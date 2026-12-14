package co.aynahealth.store

import android.net.Uri
import android.util.Log
import com.android.billingclient.api.BillingClient
import com.android.billingclient.api.BillingClientStateListener
import com.android.billingclient.api.BillingProgram
import com.android.billingclient.api.BillingProgramReportingDetailsParams
import com.android.billingclient.api.BillingResult
import com.android.billingclient.api.EnableBillingProgramParams
import com.android.billingclient.api.LaunchExternalLinkParams
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

/**
 * ayna Pro on Android (US only): Google Play's external content links program.
 * The app never takes payment. It asks Play whether the program is available to this user,
 * gets a fresh external transaction token right before each link-out (never cached; the
 * server reports purchases with it), and opens ayna's checkout through Play, which shows
 * Google's notice first. Same plugin name as the iPhone StoreKit bridge; the methods differ.
 */
@CapacitorPlugin(name = "AynaStore")
class AynaStorePlugin : Plugin() {
    private var client: BillingClient? = null

    override fun handleOnDestroy() {
        super.handleOnDestroy()
        client?.endConnection()
        client = null
    }

    /** One connected client, built with the external content links program enabled. */
    private fun withClient(call: PluginCall, block: (BillingClient) -> Unit) {
        val existing = client
        if (existing != null && existing.isReady) { block(existing); return }
        val built = existing ?: BillingClient.newBuilder(context)
            .enableBillingProgram(
                EnableBillingProgramParams.newBuilder()
                    .setBillingProgram(BillingProgram.EXTERNAL_CONTENT_LINK)
                    .build()
            )
            .build()
            .also { client = it }
        built.startConnection(object : BillingClientStateListener {
            override fun onBillingSetupFinished(result: BillingResult) {
                activity.runOnUiThread {
                    if (result.responseCode == BillingClient.BillingResponseCode.OK) block(built)
                    else call.reject("Google Play billing is unavailable", code(result.responseCode))
                }
            }
            override fun onBillingServiceDisconnected() { /* reconnects on the next call */ }
        })
    }

    private fun code(responseCode: Int): String = when (responseCode) {
        BillingClient.BillingResponseCode.USER_CANCELED -> "canceled"
        BillingClient.BillingResponseCode.BILLING_UNAVAILABLE,
        BillingClient.BillingResponseCode.FEATURE_NOT_SUPPORTED -> "unavailable"
        BillingClient.BillingResponseCode.NETWORK_ERROR,
        BillingClient.BillingResponseCode.SERVICE_DISCONNECTED,
        BillingClient.BillingResponseCode.SERVICE_UNAVAILABLE -> "retry"
        else -> "error_$responseCode"
    }

    /** { available: boolean }. Not cached: Play's answer can change (country, account). */
    @PluginMethod
    fun externalLinkAvailable(call: PluginCall) {
        withClient(call) { billing ->
            // The listener's parameter list differs between Google's Kotlin and Java samples,
            // so take the BillingResult from whichever position it arrives in.
            billing.isBillingProgramAvailableAsync(BillingProgram.EXTERNAL_CONTENT_LINK) { a, b ->
                val result = (a as? BillingResult) ?: (b as? BillingResult)
                activity.runOnUiThread {
                    call.resolve(JSObject().put("available", result?.responseCode == BillingClient.BillingResponseCode.OK))
                }
            }
        }
    }

    /** { token }: a fresh external transaction token for the link-out about to happen. */
    @PluginMethod
    fun createExternalToken(call: PluginCall) {
        withClient(call) { billing ->
            val params = BillingProgramReportingDetailsParams.newBuilder()
                .setBillingProgram(BillingProgram.EXTERNAL_CONTENT_LINK)
                .build()
            billing.createBillingProgramReportingDetailsAsync(params) { result, details ->
                activity.runOnUiThread {
                    val token = details?.externalTransactionToken
                    if (result.responseCode == BillingClient.BillingResponseCode.OK && !token.isNullOrEmpty()) {
                        call.resolve(JSObject().put("token", token))
                    } else {
                        call.reject("Could not start checkout", code(result.responseCode))
                    }
                }
            }
        }
    }

    /** Opens ayna's checkout link through Play (Google's notice, then the browser). { opened: true } */
    @PluginMethod
    fun openExternalOffer(call: PluginCall) {
        val url = call.getString("url")
        val uri = url?.let { Uri.parse(it) }
        if (uri == null || uri.scheme != "https" || uri.host != "www.aynahealth.co") {
            call.reject("Invalid link", "invalid_url"); return
        }
        withClient(call) { billing ->
            val params = LaunchExternalLinkParams.newBuilder()
                .setBillingProgram(BillingProgram.EXTERNAL_CONTENT_LINK)
                .setLinkUri(uri)
                .setLinkType(LaunchExternalLinkParams.LinkType.LINK_TO_DIGITAL_CONTENT_OFFER)
                .setLaunchMode(LaunchExternalLinkParams.LaunchMode.LAUNCH_IN_EXTERNAL_BROWSER_OR_APP)
                .build()
            billing.launchExternalLink(activity, params) { result ->
                activity.runOnUiThread {
                    if (result.responseCode == BillingClient.BillingResponseCode.OK) call.resolve(JSObject().put("opened", true))
                    else {
                        Log.w(TAG, "launchExternalLink ${result.responseCode}")
                        call.reject("Checkout did not open", code(result.responseCode))
                    }
                }
            }
        }
    }

    companion object { private const val TAG = "AynaStore" }
}
