import Capacitor
import SwiftUI

@main
struct CapacitorApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            // Sayfa çentiğin ve alt çizginin altına girmez; klavyeyi web görünümü kendisi yönetir
            CapacitorView()
                .ignoresSafeArea(.keyboard)
                .background(Color.white.ignoresSafeArea())
                .onOpenURL { url in
                    SceneDelegateProxy.shared.handle(openURL: url)
                }
                .onContinueUserActivity(NSUserActivityTypeBrowsingWeb) { activity in
                    SceneDelegateProxy.shared.handle(userActivity: activity)
                }
        }
    }
}
