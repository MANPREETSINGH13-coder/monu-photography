import Foundation
import AVFoundation
import AppKit
let asset = AVURLAsset(url: URL(fileURLWithPath: CommandLine.arguments[1]))
let gen = AVAssetImageGenerator(asset: asset)
gen.appliesPreferredTrackTransform = true
gen.maximumSize = CGSize(width: 720, height: 1280)
let image = try gen.copyCGImage(at: CMTime(seconds: 9.5, preferredTimescale: 600), actualTime: nil)
let rep = NSBitmapImageRep(cgImage: image)
try rep.representation(using: .jpeg, properties: [.compressionFactor: 0.9])!.write(to: URL(fileURLWithPath: CommandLine.arguments[2]))
