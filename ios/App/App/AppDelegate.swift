
import UIKit
import Capacitor
import FirebaseCore

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {

        print("CHYVE: Starting Firebase configuration")

        print(
            "CHYVE: GoogleService-Info.plist exists:",
            Bundle.main.path(
                forResource: "GoogleService-Info",
                ofType: "plist"
            ) != nil
        )

        FirebaseApp.configure()

        if let firebaseApp = FirebaseApp.app() {
            print("CHYVE: Firebase initialized:", firebaseApp.name)
        } else {
            print("CHYVE: FirebaseApp.app() returned nil")
        }

        return true
    }

    func applicationWillResignActive(_ application: UIApplication) {
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
    }

    func applicationWillTerminate(_ application: UIApplication) {
    }

    func application(
        _ application: UIApplication,
        configurationForConnecting connectingSceneSession: UISceneSession,
        options: UIScene.ConnectionOptions
    ) -> UISceneConfiguration {

        let config = UISceneConfiguration(
            name: "Default Configuration",
            sessionRole: connectingSceneSession.role
        )

        config.delegateClass = SceneDelegate.self
        return config
    }
}

