import UIKit
import AVFoundation
import UserNotifications

@main
final class AppDelegate: UIResponder, UIApplicationDelegate, UNUserNotificationCenterDelegate {
    var window: UIWindow?

    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Quran and dhikr audio keep playing with the screen off
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: [])
        UNUserNotificationCenter.current().delegate = self
        let w = UIWindow(frame: UIScreen.main.bounds)
        w.rootViewController = WebViewController.shared
        w.makeKeyAndVisible()
        window = w
        return true
    }

    // adhan time while the app is open: show the alert and play the whole adhan
    func userNotificationCenter(_ center: UNUserNotificationCenter,
                                willPresent notification: UNNotification,
                                withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        let info = notification.request.content.userInfo
        if let snd = info["snd"] as? String, Bridge.adhanKeys.contains(snd) {
            WebViewController.shared.playAdhan(snd)
            completionHandler([.banner, .list])
        } else {
            completionHandler([.banner, .list, .sound])
        }
    }

    // tapping an alert opens the right page (and the whole adhan for an adhan alert)
    func userNotificationCenter(_ center: UNUserNotificationCenter,
                                didReceive response: UNNotificationResponse,
                                withCompletionHandler completionHandler: @escaping () -> Void) {
        let info = response.notification.request.content.userInfo
        WebViewController.shared.openFromNotification(route: info["route"] as? String ?? "",
                                                      snd: info["snd"] as? String ?? "")
        completionHandler()
    }
}
