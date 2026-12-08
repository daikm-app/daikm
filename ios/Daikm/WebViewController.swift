import UIKit
import WebKit
import AVFoundation
import CoreLocation
import UserNotifications
import UniformTypeIdentifiers

/// Breaks the retain cycle between WKUserContentController and the controller.
final class WeakScriptHandler: NSObject, WKScriptMessageHandler {
    weak var target: WKScriptMessageHandler?
    init(_ target: WKScriptMessageHandler) { self.target = target }
    func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) {
        target?.userContentController(c, didReceive: message)
    }
}

final class WebViewController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler,
                                CLLocationManagerDelegate, UIDocumentPickerDelegate {
    static let shared = WebViewController()

    private(set) var web: WKWebView!
    private let synth = AVSpeechSynthesizer()
    private let loc = CLLocationManager()
    private var wantLocation = false
    private var adhanPlayer: AVAudioPlayer?
    private var pendingOpen: (String, String)?
    private var loaded = false
    private var lightBar = true
    private let bottomBand = UIView()

    override var preferredStatusBarStyle: UIStatusBarStyle { lightBar ? .lightContent : .darkContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        let brand = UIColor(red: 0.055, green: 0.290, blue: 0.322, alpha: 1)
        view.backgroundColor = brand

        let cfg = WKWebViewConfiguration()
        cfg.setURLSchemeHandler(LocalScheme(), forURLScheme: "daikm")
        cfg.allowsInlineMediaPlayback = true
        cfg.mediaTypesRequiringUserActionForPlayback = []
        let uc = WKUserContentController()
        let voices = Array(Set(AVSpeechSynthesisVoice.speechVoices().map { $0.language })).sorted()
        let vjson = (try? JSONSerialization.data(withJSONObject: voices)).flatMap { String(data: $0, encoding: .utf8) } ?? "[]"
        uc.addUserScript(WKUserScript(source: "window.__iosVoices=\(vjson);window.__iosApp=1;",
                                      injectionTime: .atDocumentStart, forMainFrameOnly: true))
        uc.add(WeakScriptHandler(self), name: "noor")
        cfg.userContentController = uc

        web = WKWebView(frame: view.bounds, configuration: cfg)
        web.translatesAutoresizingMaskIntoConstraints = false
        web.navigationDelegate = self
        web.uiDelegate = self
        web.isOpaque = false
        web.backgroundColor = brand
        web.scrollView.backgroundColor = brand
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.allowsBackForwardNavigationGestures = false
        view.addSubview(web)
        // like the Android app: the page sits between the status bar and the home indicator;
        // the band above takes the header colour, the band below the bottom-bar colour
        bottomBand.translatesAutoresizingMaskIntoConstraints = false
        bottomBand.backgroundColor = UIColor(red: 0.99, green: 0.98, blue: 0.96, alpha: 1)
        view.addSubview(bottomBand)
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            web.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor),
            web.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            bottomBand.topAnchor.constraint(equalTo: web.bottomAnchor),
            bottomBand.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            bottomBand.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            bottomBand.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])

        for edge in [UIRectEdge.left, UIRectEdge.right] {
            let g = UIScreenEdgePanGestureRecognizer(target: self, action: #selector(edgeBack(_:)))
            g.edges = edge
            view.addGestureRecognizer(g)
        }
        loc.delegate = self
        if let u = URL(string: "daikm://app/index.html") { web.load(URLRequest(url: u)) }
    }

    // MARK: messages from the page
    func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let o = message.body as? [String: Any], let a = o["a"] as? String else { return }
        let s: (String) -> String = { o[$0] as? String ?? "" }
        switch a {
        case "speak": speak(s("t"), s("l"))
        case "stop": synth.stopSpeaking(at: .immediate)
        case "compassStart": startCompass()
        case "compassStop": loc.stopUpdatingHeading()
        case "geo": requestLocation()
        case "haptic": let g = UIImpactFeedbackGenerator(style: .light); g.prepare(); g.impactOccurred()
        case "adhanSchedule": Bridge.schedule(s("list"), city: s("city"))
        case "adhanTest": playAdhan(s("k"))
        case "adhanStop": stopAdhan()
        case "notifAsk": UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { _, _ in }
        case "share": share([s("t")])
        case "fileSave": saveFile(s("n"), s("t"))
        case "fileOpen": openFile()
        case "net": net(s("u"), id: s("id"))
        case "bar": setBar(s("c"))
        case "bottom": if let c = WebViewController.color(s("c")) { bottomBand.backgroundColor = c }
        default: break
        }
    }

    // MARK: speech (phone voice for Arabic / other languages)
    private func speak(_ text: String, _ lang: String) {
        synth.stopSpeaking(at: .immediate)
        let u = AVSpeechUtterance(string: text)
        u.voice = bestVoice(lang)
        u.rate = AVSpeechUtteranceDefaultSpeechRate * 0.9
        synth.speak(u)
    }

    private func bestVoice(_ lang: String) -> AVSpeechSynthesisVoice? {
        if lang == "ar" {
            for p in ["ar-SA", "ar-001"] { if let v = AVSpeechSynthesisVoice(language: p) { return v } }
        }
        let all = AVSpeechSynthesisVoice.speechVoices()
        return all.first(where: { $0.language == lang || $0.language.hasPrefix(lang + "-") }) ?? AVSpeechSynthesisVoice(language: lang)
    }

    // MARK: Qibla compass and location (used on the phone only)
    private func startCompass() {
        guard CLLocationManager.headingAvailable() else { return }
        loc.headingFilter = 1
        loc.startUpdatingHeading()
    }

    func locationManager(_ manager: CLLocationManager, didUpdateHeading newHeading: CLHeading) {
        let h = newHeading.trueHeading >= 0 ? newHeading.trueHeading : newHeading.magneticHeading
        js("window.onNativeHeading&&window.onNativeHeading(\(h))")
    }

    private func requestLocation() {
        wantLocation = true
        switch loc.authorizationStatus {
        case .notDetermined:
            loc.requestWhenInUseAuthorization()
        case .denied, .restricted:
            wantLocation = false
            js("window.onNativeLocationError&&window.onNativeLocationError()")
        default:
            loc.desiredAccuracy = kCLLocationAccuracyKilometer
            loc.requestLocation()
        }
    }

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        if wantLocation && manager.authorizationStatus != .notDetermined { requestLocation() }
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard wantLocation, let l = locations.last else { return }
        wantLocation = false
        js("window.onNativeLocation&&window.onNativeLocation(\(l.coordinate.latitude),\(l.coordinate.longitude))")
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        if wantLocation {
            wantLocation = false
            js("window.onNativeLocationError&&window.onNativeLocationError()")
        }
    }

    // MARK: adhan
    func playAdhan(_ key: String) {
        guard Bridge.adhanKeys.contains(key),
              let url = Bundle.main.url(forResource: key, withExtension: "mp3", subdirectory: "Adhan")
                ?? Bundle.main.url(forResource: key, withExtension: "mp3") else { return }
        adhanPlayer?.stop()
        try? AVAudioSession.sharedInstance().setActive(true)
        adhanPlayer = try? AVAudioPlayer(contentsOf: url)
        adhanPlayer?.play()
    }

    private func stopAdhan() {
        adhanPlayer?.stop()
        adhanPlayer = nil
    }

    func openFromNotification(route: String, snd: String) {
        if loaded {
            js("window.__iosOpen&&window.__iosOpen(\(jsString(route)),\(jsString(snd)))")
        } else {
            pendingOpen = (route, snd)
        }
    }

    // MARK: share, backup file
    private func share(_ items: [Any]) {
        let vc = UIActivityViewController(activityItems: items, applicationActivities: nil)
        vc.popoverPresentationController?.sourceView = view
        vc.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
        topController().present(vc, animated: true)
    }

    private func saveFile(_ name: String, _ text: String) {
        let safe = name.replacingOccurrences(of: "/", with: "_")
        let url = FileManager.default.temporaryDirectory.appendingPathComponent(safe.isEmpty ? "daikm.json" : safe)
        do { try text.write(to: url, atomically: true, encoding: .utf8) } catch { return }
        share([url])
    }

    private func openFile() {
        let p = UIDocumentPickerViewController(forOpeningContentTypes: [.json, .plainText, .text, .data], asCopy: true)
        p.delegate = self
        topController().present(p, animated: true)
    }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        guard let u = urls.first, let text = try? String(contentsOf: u, encoding: .utf8) else { return }
        js("window.onBackupFile&&window.onBackupFile(\(jsString(text)))")
    }

    // MARK: network helper for pages whose servers block web requests
    private func net(_ u: String, id: String) {
        guard let url = URL(string: u), url.scheme == "https" else {
            js("window.__net&&window.__net(\(jsString(id)),null)")
            return
        }
        URLSession.shared.dataTask(with: url) { [weak self] data, _, _ in
            let text = data.flatMap { String(data: $0, encoding: .utf8) }
            DispatchQueue.main.async {
                guard let self = self else { return }
                self.js("window.__net&&window.__net(\(self.jsString(id)),\(text.map { self.jsString($0) } ?? "null"))")
            }
        }.resume()
    }

    // MARK: status bar colour follows the page header
    private func setBar(_ text: String) {
        guard let c = WebViewController.color(text) else { return }
        var r: CGFloat = 0, g: CGFloat = 0, b: CGFloat = 0, a: CGFloat = 0
        c.getRed(&r, green: &g, blue: &b, alpha: &a)
        lightBar = (0.299 * r + 0.587 * g + 0.114 * b) < 0.62
        view.backgroundColor = c
        setNeedsStatusBarAppearanceUpdate()
    }

    /// "#rrggbb" or "rgb(r, g, b)" / "rgba(r, g, b, a)"
    static func color(_ text: String) -> UIColor? {
        var h = text.trimmingCharacters(in: .whitespaces).lowercased()
        if h.hasPrefix("rgb") {
            let nums = h.components(separatedBy: CharacterSet(charactersIn: "0123456789.").inverted).filter { !$0.isEmpty }.compactMap { Double($0) }
            guard nums.count >= 3 else { return nil }
            if nums.count >= 4 && nums[3] == 0 { return nil }
            return UIColor(red: CGFloat(nums[0] / 255), green: CGFloat(nums[1] / 255), blue: CGFloat(nums[2] / 255), alpha: 1)
        }
        if h.hasPrefix("#") { h.removeFirst() }
        guard h.count == 6, let v = UInt32(h, radix: 16) else { return nil }
        return UIColor(red: CGFloat((v >> 16) & 0xff) / 255, green: CGFloat((v >> 8) & 0xff) / 255, blue: CGFloat(v & 0xff) / 255, alpha: 1)
    }

    @objc private func edgeBack(_ g: UIScreenEdgePanGestureRecognizer) {
        if g.state == .ended { js("window.noorBack&&window.noorBack()") }
    }

    // MARK: navigation — the app's own pages stay inside, other sites open in Safari
    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let u = navigationAction.request.url, let scheme = u.scheme?.lowercased() else {
            decisionHandler(.cancel)
            return
        }
        if ["daikm", "about", "data", "blob"].contains(scheme) {
            decisionHandler(.allow)
            return
        }
        let isMain = navigationAction.targetFrame?.isMainFrame ?? true
        if isMain {
            UIApplication.shared.open(u)
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let u = navigationAction.request.url { UIApplication.shared.open(u) }
        return nil
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        loaded = true
        if let p = pendingOpen {
            pendingOpen = nil
            DispatchQueue.main.asyncAfter(deadline: .now() + 1.2) { self.openFromNotification(route: p.0, snd: p.1) }
        }
        runScreenshotScriptIfAsked()
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.reload()
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
        topController().present(a, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "✕", style: .cancel) { _ in completionHandler(false) })
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) })
        topController().present(a, animated: true)
    }

    func webView(_ webView: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin,
                 initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType,
                 decisionHandler: @escaping (WKPermissionDecision) -> Void) {
        decisionHandler(.prompt)
    }

    func webView(_ webView: WKWebView, requestDeviceOrientationAndMotionPermissionFor origin: WKSecurityOrigin,
                 initiatedByFrame frame: WKFrameInfo, decisionHandler: @escaping (WKPermissionDecision) -> Void) {
        decisionHandler(.grant)
    }

    // MARK: App Store screenshots (only when started with -shot by the build machine)
    private func runScreenshotScriptIfAsked() {
        let args = ProcessInfo.processInfo.arguments
        guard let i = args.firstIndex(of: "-shot"), i + 1 < args.count else { return }
        let route = args[i + 1]
        var lang = "ku"
        if let j = args.firstIndex(of: "-shotLang"), j + 1 < args.count { lang = args[j + 1] }
        let code = "try{st.wel=1;st.lang=\(jsString(lang));st.cityKey=st.cityKey||'Sulaymaniyah';save();route=\(route);render();window.scrollTo(0,0)}catch(e){}"
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) { self.js(code) }
    }

    // MARK: helpers
    func js(_ code: String) {
        if Thread.isMainThread {
            web?.evaluateJavaScript(code, completionHandler: nil)
        } else {
            DispatchQueue.main.async { self.web?.evaluateJavaScript(code, completionHandler: nil) }
        }
    }

    func jsString(_ s: String) -> String {
        guard let d = try? JSONSerialization.data(withJSONObject: [s]),
              let a = String(data: d, encoding: .utf8), a.count >= 2 else { return "\"\"" }
        return String(a.dropFirst().dropLast())
    }

    private func topController() -> UIViewController {
        var c: UIViewController = self
        while let p = c.presentedViewController { c = p }
        return c
    }
}
