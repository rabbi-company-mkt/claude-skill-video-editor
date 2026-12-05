import Foundation
import Vision
import CoreImage
import CoreVideo
let W = 1080, H = 1920, N = W*H*4
let ctx = CIContext()
let req = VNGenerateForegroundInstanceMaskRequest()
let inp = FileHandle.standardInput, out = FileHandle.standardOutput
var gray = [UInt8](repeating: 0, count: W*H)
let cs = CGColorSpaceCreateDeviceGray()
while true {
  var d = Data(capacity: N)
  while d.count < N { let c = inp.readData(ofLength: N - d.count); if c.isEmpty { exit(0) }; d.append(c) }
  autoreleasepool {
    let img = CIImage(bitmapData: d, bytesPerRow: W*4, size: CGSize(width: W, height: H), format: .BGRA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
    let h = VNImageRequestHandler(ciImage: img)
    try! h.perform([req])
    var s = CIImage(color: CIColor.black).cropped(to: CGRect(x: 0, y: 0, width: W, height: H))
    if let o = req.results?.first {
      let pb = try! o.generateScaledMaskForImage(forInstances: o.allInstances, from: h)
      s = CIImage(cvPixelBuffer: pb, options: [.colorSpace: NSNull()])
    }
    gray.withUnsafeMutableBytes { p in ctx.render(s, toBitmap: p.baseAddress!, rowBytes: W, bounds: CGRect(x: 0, y: 0, width: W, height: H), format: .L8, colorSpace: nil) }
    out.write(Data(gray))
  }
}
