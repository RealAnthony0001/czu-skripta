// Vyrenderuje HTML soubory do PNG 1280×720 přes WebKit: swift shot.swift <root> a.html a.png [b.html b.png …]
// SHOT_W / SHOT_H = rozměr okna v px (výchozí 1280×720; vyšší SHOT_H pro dlouhé stránky)
// a.html#/id-tématu otevře stránku rovnou na tématu (hash)
// SHOT_DELAY=<s> prodlouží čekání před snímkem (animované stránky, např. myšlenková mapa)
import AppKit
import WebKit

let args = Array(CommandLine.arguments.dropFirst())
let root = URL(fileURLWithPath: args[0])
var jobs = stride(from: 1, to: args.count - 1, by: 2).map { (args[$0], args[$0 + 1]) }

class Shooter: NSObject, WKNavigationDelegate {
  let env = ProcessInfo.processInfo.environment
  lazy var web = WKWebView(frame: NSRect(x: 0, y: 0, width: Double(env["SHOT_W"] ?? "") ?? 1280, height: Double(env["SHOT_H"] ?? "") ?? 720))
  override init() { super.init(); web.navigationDelegate = self; next() }
  func next() {
    guard !jobs.isEmpty else { exit(0) }
    // „stránka.html#/téma“ – hash se předá jako fragment URL (cesta s # by jinak nešla otevřít)
    let parts = jobs[0].0.split(separator: "#", maxSplits: 1).map(String.init)
    var url = URL(fileURLWithPath: parts[0])
    if parts.count > 1, var c = URLComponents(url: url, resolvingAgainstBaseURL: false) { c.fragment = parts[1]; url = c.url ?? url }
    web.loadFileURL(url, allowingReadAccessTo: root)
  }
  func webView(_ w: WKWebView, didFinish _: WKNavigation!) {
    DispatchQueue.main.asyncAfter(deadline: .now() + (Double(ProcessInfo.processInfo.environment["SHOT_DELAY"] ?? "") ?? 0.15)) { // nechat doběhnout layout a fonty
      let cfg = WKSnapshotConfiguration(); cfg.snapshotWidth = NSNumber(value: Double(self.env["SHOT_W"] ?? "") ?? 1280)
      w.takeSnapshot(with: cfg) { img, err in
        guard let img, let tiff = img.tiffRepresentation, let png = NSBitmapImageRep(data: tiff)?.representation(using: .png, properties: [:])
        else { FileHandle.standardError.write("snapshot failed: \(String(describing: err))\n".data(using: .utf8)!); exit(1) }
        try! png.write(to: URL(fileURLWithPath: jobs.removeFirst().1))
        self.next()
      }
    }
  }
}

let app = NSApplication.shared
let s = Shooter()
app.run()
