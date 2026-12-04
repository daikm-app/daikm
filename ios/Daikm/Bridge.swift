import Foundation
import UserNotifications

enum Bridge {
    /// adhans bundled with the app (full mp3 in Adhan/, 29-second alert sound adhan_<key>.wav)
    static let adhanKeys: Set<String> = ["nezhadkurd", "nezhadnahawand", "makkah1", "dosari", "assaffajr", "qatami"]

    /// list from the page: [[timeMs, title, sound, body?, routeJson?], ...]  (iOS keeps at most 64 alerts)
    static func schedule(_ json: String, city: String) {
        let center = UNUserNotificationCenter.current()
        center.removeAllPendingNotificationRequests()
        guard let data = json.data(using: .utf8),
              let arr = (try? JSONSerialization.jsonObject(with: data)) as? [[Any]],
              !arr.isEmpty else { return }
        center.requestAuthorization(options: [.alert, .sound, .badge]) { granted, _ in
            guard granted else { return }
            let now = Date().timeIntervalSince1970 * 1000
            var n = 0
            for e in arr {
                if n >= 60 { break }
                guard e.count >= 3, let ms = (e[0] as? NSNumber)?.doubleValue, ms > now + 1000 else { continue }
                let title = e[1] as? String ?? ""
                let snd = e[2] as? String ?? "beep"
                let body = e.count > 3 ? (e[3] as? String ?? "") : ""
                let route = e.count > 4 ? (e[4] as? String ?? "") : ""
                let content = UNMutableNotificationContent()
                let isAdhan = adhanKeys.contains(snd)
                content.title = isAdhan ? "🕌 " + title : title
                content.body = body.isEmpty ? city : body
                if isAdhan {
                    content.sound = UNNotificationSound(named: UNNotificationSoundName("adhan_\(snd).wav"))
                } else if snd == "vib" {
                    content.sound = nil
                } else {
                    content.sound = .default
                }
                content.userInfo = ["snd": snd, "route": route]
                let date = Date(timeIntervalSince1970: ms / 1000)
                let comps = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute, .second], from: date)
                let trigger = UNCalendarNotificationTrigger(dateMatching: comps, repeats: false)
                center.add(UNNotificationRequest(identifier: "daikm_\(Int(ms))_\(n)", content: content, trigger: trigger))
                n += 1
            }
        }
    }
}
