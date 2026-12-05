// Recorta o primeiro plano (Vision, local). Uso: recorte ENTRADA SAIDA_MASCARA
import Foundation
import Vision
import CoreImage
let a = CommandLine.arguments
let img = CIImage(contentsOf: URL(fileURLWithPath: a[1]))!
let req = VNGenerateForegroundInstanceMaskRequest()
let h = VNImageRequestHandler(ciImage: img, options: [:])
try h.perform([req])
guard let r = req.results?.first else { print("sem objeto"); exit(1) }
let buf = try r.generateScaledMaskForImage(forInstances: r.allInstances, from: h)
let ci = CIImage(cvPixelBuffer: buf)
try CIContext().writePNGRepresentation(of: ci, to: URL(fileURLWithPath: a[2]), format: .L8, colorSpace: CGColorSpaceCreateDeviceGray())
print("instancias:", r.allInstances.count)
