import Foundation
import WebKit

/// Serves the app's own files (bundle folder "www") at daikm://app/… so the page has a stable origin
/// (its saved settings, bookmarks and progress stay between launches) and works fully offline.
final class LocalScheme: NSObject, WKURLSchemeHandler {
    private let root: URL = Bundle.main.url(forResource: "www", withExtension: nil)
        ?? Bundle.main.bundleURL.appendingPathComponent("www")

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url else { return }
        var path = url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        let rel = String((path.removingPercentEncoding ?? path).dropFirst())
        let file = root.appendingPathComponent(rel).standardizedFileURL
        let inside = file.path.hasPrefix(root.standardizedFileURL.path)
        guard inside, let data = try? Data(contentsOf: file) else {
            let r = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": "text/plain"])!
            urlSchemeTask.didReceive(r)
            urlSchemeTask.didReceive(Data())
            urlSchemeTask.didFinish()
            return
        }
        let headers = ["Content-Type": LocalScheme.mime(file.pathExtension),
                       "Content-Length": String(data.count),
                       "Access-Control-Allow-Origin": "*",
                       "Cache-Control": "no-cache"]
        let r = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers)!
        urlSchemeTask.didReceive(r)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {}

    static func mime(_ ext: String) -> String {
        switch ext.lowercased() {
        case "html", "htm": return "text/html; charset=utf-8"
        case "js": return "text/javascript; charset=utf-8"
        case "json": return "application/json; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "txt": return "text/plain; charset=utf-8"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "webp": return "image/webp"
        case "svg": return "image/svg+xml"
        case "ttf": return "font/ttf"
        case "otf": return "font/otf"
        case "woff": return "font/woff"
        case "woff2": return "font/woff2"
        case "mp3": return "audio/mpeg"
        case "webmanifest": return "application/manifest+json"
        default: return "application/octet-stream"
        }
    }
}
