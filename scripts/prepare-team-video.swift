import Foundation
import AVFoundation

let input = URL(fileURLWithPath: CommandLine.arguments[1])
let output = URL(fileURLWithPath: CommandLine.arguments[2])
let asset = AVURLAsset(url: input)
guard let video = asset.tracks(withMediaType: .video).first else { fatalError("No video track") }
let composition = AVMutableComposition()
let track = composition.addMutableTrack(withMediaType: .video, preferredTrackID: kCMPersistentTrackID_Invalid)!
try track.insertTimeRange(CMTimeRange(start: .zero, duration: asset.duration), of: video, at: .zero)
track.preferredTransform = video.preferredTransform
guard let export = AVAssetExportSession(asset: composition, presetName: AVAssetExportPreset1280x720) else {
 fatalError("Export preset unavailable")
}
export.outputURL = output
export.outputFileType = .mp4
export.shouldOptimizeForNetworkUse = true
export.fileLengthLimit = 5_000_000
let done = DispatchSemaphore(value: 0)
export.exportAsynchronously { done.signal() }
done.wait()
if export.status != .completed { fatalError("Export failed: \(String(describing: export.error))") }
print("Silent team video exported", CMTimeGetSeconds(asset.duration))
