import Capacitor
import SwiftUI
import WebKit

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        DugunViewController()
    }

    public func updateUIViewController(_ viewController: CAPBridgeViewController, context: Context) {}
}

class DugunViewController: CAPBridgeViewController {
    private var navigationFilter: NavigationFilter?

    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(DugunPlugin())
        guard let webView else { return }
        webView.allowsBackForwardNavigationGestures = true
        let filter = NavigationFilter(next: webView.navigationDelegate)
        navigationFilter = filter
        webView.navigationDelegate = filter
    }
}

/// Yarıda bırakılan geçişler (çift dokunma, dışarıda açılan bağlantı) hata sayılmaz; yoksa çevrimdışı ekran açılırdı.
/// Diğer bütün çağrılar Capacitor'ın kendi temsilcisine gider.
final class NavigationFilter: NSObject, WKNavigationDelegate {
    private weak var next: WKNavigationDelegate?

    init(next: WKNavigationDelegate?) {
        self.next = next
    }

    private func isHarmless(_ error: Error) -> Bool {
        let error = error as NSError
        return (error.domain == NSURLErrorDomain && error.code == NSURLErrorCancelled) || (error.domain == "WebKitErrorDomain" && error.code == 102)
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        if !isHarmless(error) { next?.webView?(webView, didFail: navigation, withError: error) }
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        if !isHarmless(error) { next?.webView?(webView, didFailProvisionalNavigation: navigation, withError: error) }
    }

    override func responds(to selector: Selector!) -> Bool {
        super.responds(to: selector) || (next?.responds(to: selector) ?? false)
    }

    override func forwardingTarget(for selector: Selector!) -> Any? {
        next
    }
}
