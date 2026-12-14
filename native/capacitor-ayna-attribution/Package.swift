// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "CapacitorAynaAttribution",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "CapacitorAynaAttribution", targets: ["AynaAttributionPlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor-swift-pm.git", from: "8.0.0"),
        // TikTok App Events SDK (tiktok/tiktok-business-ios-sdk). Pinned so an SDK update
        // can't change what is collected without a code review.
        .package(url: "https://github.com/tiktok/tiktok-business-ios-sdk.git", exact: "1.7.2")
    ],
    targets: [
        .target(
            name: "AynaAttributionPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor-swift-pm"),
                .product(name: "Cordova", package: "capacitor-swift-pm"),
                .product(name: "TikTokBusinessSDK", package: "tiktok-business-ios-sdk")
            ],
            path: "ios/Sources/AynaAttributionPlugin")
    ]
)
