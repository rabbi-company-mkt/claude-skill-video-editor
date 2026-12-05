// Gera a máscara da pessoa (Vision, qualidade "accurate") de cada quadro e escreve bytes cinza 8 bits no stdout.
// Uso: swift matte_pessoa.swift entrada.mp4 | ffmpeg -f rawvideo -pix_fmt gray -s 1080x1920 -r 30 -i - ...
import AVFoundation
import Vision
import CoreImage
import Foundation

let url = URL(fileURLWithPath: CommandLine.arguments[1])
let asset = AVURLAsset(url: url)
let sem = DispatchSemaphore(value: 0)
var track: AVAssetTrack!
Task { track = try! await asset.loadTracks(withMediaType: .video).first!; sem.signal() }
sem.wait()
let reader = try! AVAssetReader(asset: asset)
let out = AVAssetReaderTrackOutput(track: track, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA])
reader.add(out)
reader.startReading()
let W = 1080, H = 1920
let ctx = CIContext(options: [.workingColorSpace: NSNull()])
let req = VNGeneratePersonSegmentationRequest()
req.qualityLevel = .accurate
req.outputPixelFormat = kCVPixelFormatType_OneComponent8
var buf = [UInt8](repeating: 0, count: W * H)
let stdout = FileHandle.standardOutput
var n = 0
while let sb = out.copyNextSampleBuffer(), let pb = CMSampleBufferGetImageBuffer(sb) {
    try! VNImageRequestHandler(cvPixelBuffer: pb, options: [:]).perform([req])
    let m = req.results!.first!.pixelBuffer
    let ci = CIImage(cvPixelBuffer: m)
    let s = ci.transformed(by: CGAffineTransform(scaleX: CGFloat(W) / ci.extent.width, y: CGFloat(H) / ci.extent.height))
    buf.withUnsafeMutableBytes { p in
        ctx.render(s, toBitmap: p.baseAddress!, rowBytes: W, bounds: CGRect(x: 0, y: 0, width: W, height: H), format: .L8, colorSpace: nil)
    }
    stdout.write(Data(buf))
    n += 1
}
FileHandle.standardError.write("quadros: \(n)\n".data(using: .utf8)!)
