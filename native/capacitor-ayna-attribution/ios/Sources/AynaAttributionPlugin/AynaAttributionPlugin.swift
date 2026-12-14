import Foundation
import Capacitor
import TikTokBusinessSDK

/// TikTok App Events SDK, for TikTok ad install attribution (Dec 8 2026).
///
/// What it sends to TikTok: install, app launch and retention (day-2 return) events, plus the
/// SKAdNetwork conversion value updates Apple uses for attribution. Nothing else.
///
/// What it never sends:
/// - Enhanced Data Postback is turned off. With it on, the SDK reads the text of on-screen
///   labels and taps and uploads them. ayna screens show health information, and TikTok's
///   data terms forbid sending sensitive data, so it stays off.
/// - Purchase tracking is off. ayna Pro uses StoreKit 2 (AynaStorePlugin); the SDK's StoreKit
///   observer stays out of that checkout.
/// - No custom events, no user identity (identifyWithExternalID is never called), no quiz
///   answers, symptoms, cycle or wearable data.
/// - The SDK does not show Apple's tracking (ATT) prompt, and this plugin never asks for it,
///   so TikTok gets no IDFA. Attribution comes from SKAdNetwork.
///
/// Keys come from Info.plist (AynaTikTokAppId, AynaTikTokAccessToken), which read the build
/// settings AYNA_TIKTOK_APP_ID and AYNA_TIKTOK_ACCESS_TOKEN from ios/tiktok.xcconfig (not
/// committed; copy ios/tiktok.xcconfig.example). If either is empty, the SDK is not started.
@objc(AynaAttributionPlugin)
public class AynaAttributionPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "AynaAttributionPlugin"
    public let jsName = "AynaAttribution"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "status", returnType: CAPPluginReturnPromise)
    ]

    /// Apple App Store id of ayna health.
    private static let appleAppId = "6811648781"

    override public func load() {
        AynaAttributionPlugin.startTikTok()
    }

    private static func plistString(_ key: String) -> String {
        let value = (Bundle.main.object(forInfoDictionaryKey: key) as? String) ?? ""
        let trimmed = value.trimmingCharacters(in: .whitespacesAndNewlines)
        // An unset build setting can arrive as the literal "$(NAME)".
        return trimmed.hasPrefix("$(") ? "" : trimmed
    }

    private static func startTikTok() {
        guard !TikTokBusiness.isInitialized() else { return }
        let tiktokAppId = plistString("AynaTikTokAppId")
        let accessToken = plistString("AynaTikTokAccessToken")
        guard !tiktokAppId.isEmpty, !accessToken.isEmpty else {
            CAPLog.print("AynaAttribution: TikTok keys not set, SDK not started")
            return
        }
        guard let config = TikTokConfig(accessToken: accessToken, appId: appleAppId, tiktokAppId: tiktokAppId) else {
            CAPLog.print("AynaAttribution: TikTok config could not be created")
            return
        }
        config.disableAutoEnhancedDataPostbackEvent()
        config.disablePaymentTracking()
        #if DEBUG
        config.enableDebugMode()
        #endif
        TikTokBusiness.initializeSdk(config) { success, error in
            if !success {
                CAPLog.print("AynaAttribution: TikTok SDK failed to start: \(error?.localizedDescription ?? "unknown")")
            }
        }
    }

    /// For checking a build: whether the SDK started and which version it is.
    @objc func status(_ call: CAPPluginCall) {
        call.resolve([
            "initialized": TikTokBusiness.isInitialized(),
            "sdkVersion": TikTokBusiness.getSDKVersion()
        ])
    }
}
