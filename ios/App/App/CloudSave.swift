import CloudKit
import Capacitor
import UIKit

// Keeps a copy of the player's games in their own iCloud. The game asks for it through HOST.cloud in public/js/host.js.
// There is one record in the player's private database, with all three slots in it. Nothing goes to our server.
// Every save writes a new "rev". A device names the revs it knows, and if iCloud holds any other, a different device
// has saved since, so nothing is written and the game asks the player which games to keep.
@objc(CloudSavePlugin)
class CloudSavePlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "CloudSavePlugin"
    let jsName = "CloudSave"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "save", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "load", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "remove", returnType: CAPPluginReturnPromise)
    ]

    // Asking for a container without the iCloud permission stops the app. The release build sets INN_CLOUD only when
    // it is signed with that permission, and without it the plugin is never added, so the game hides the switch.
    static var allowed: Bool { Bundle.main.object(forInfoDictionaryKey: "InnChargeCloud") as? String == "YES" }

    private static let container = "iCloud.com.blackwaterdigitalsolutions.inncharge"
    private static let id = CKRecord.ID(recordName: "games")

    private enum Trouble: Error { case unread }

    @objc func save(_ call: CAPPluginCall) {
        guard let text = call.getString("data"), let rev = call.getString("rev") else { return call.reject("Nothing to save", "other") }
        let known = call.getArray("known")?.compactMap { $0 as? String } ?? []
        let create = call.getBool("create") ?? false
        run(call) { db in
            var record = CKRecord(recordType: "SavedGames", recordID: Self.id)
            // only the rev, so a save does not download the old games first
            switch try await db.records(for: [Self.id], desiredKeys: ["rev"])[Self.id] {
            case .success(let there)?:
                guard let now = there["rev"] as? String, known.contains(now) else { return ["clash": true] }
                record = there
            case .failure(let error)?:
                guard Self.missing(error) else { throw error }
                if !create { return ["gone": true] }
            case nil:
                if !create { return ["gone": true] }
            }
            let file = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
            defer { try? FileManager.default.removeItem(at: file) }
            try (Data(text.utf8) as NSData).compressed(using: .zlib).write(to: file)
            record["data"] = CKAsset(fileURL: file)
            record["rev"] = rev
            do {
                // iCloud refuses this if the record changed since it was read above
                let done = try await db.save(record)
                return ["at": Self.time(done)]
            } catch let error as CKError where error.code == .serverRecordChanged {
                return ["clash": true]
            }
        }
    }

    @objc func load(_ call: CAPPluginCall) {
        run(call) { db in
            let record: CKRecord
            do { record = try await db.record(for: Self.id) } catch {
                if Self.missing(error) { return ["none": true] }
                throw error
            }
            guard let rev = record["rev"] as? String, let file = (record["data"] as? CKAsset)?.fileURL,
                  let raw = try? (Data(contentsOf: file) as NSData).decompressed(using: .zlib),
                  let text = String(data: raw as Data, encoding: .utf8) else { throw Trouble.unread }
            return ["rev": rev, "at": Self.time(record), "data": text]
        }
    }

    @objc func remove(_ call: CAPPluginCall) {
        run(call) { db in
            do { _ = try await db.deleteRecord(withID: Self.id) } catch {
                if !Self.missing(error) { throw error }
            }
            return [:]
        }
    }

    // The last save starts as the player leaves the app, so ask iOS for the time to finish it
    private func run(_ call: CAPPluginCall, _ work: @escaping (CKDatabase) async throws -> [String: Any]) {
        DispatchQueue.main.async {
            var task = UIBackgroundTaskIdentifier.invalid
            let end = {
                if task != .invalid { UIApplication.shared.endBackgroundTask(task) }
                task = .invalid
            }
            task = UIApplication.shared.beginBackgroundTask(withName: "iCloud save", expirationHandler: end)
            Task { @MainActor in
                let limits = CKOperation.Configuration()
                limits.timeoutIntervalForRequest = 30
                limits.timeoutIntervalForResource = 60
                limits.qualityOfService = .userInitiated
                do {
                    let db = CKContainer(identifier: Self.container).privateCloudDatabase
                    call.resolve(try await db.configuredWith(configuration: limits) { try await work($0) })
                } catch {
                    call.reject(error.localizedDescription, Self.code(error))
                }
                end()
            }
        }
    }

    private static func time(_ record: CKRecord) -> Double { (record.modificationDate ?? Date()).timeIntervalSince1970 * 1000 }

    private static func missing(_ error: Error) -> Bool { (error as? CKError)?.code == .unknownItem }

    // the words for each of these are in ui.js
    private static func code(_ error: Error) -> String {
        if error is Trouble { return "unread" }
        guard let error = error as? CKError else { return "other" }
        switch error.code {
        case .notAuthenticated, .accountTemporarilyUnavailable, .managedAccountRestricted: return "account"
        case .quotaExceeded: return "full"
        case .networkUnavailable, .networkFailure: return "network"
        default: return "other"
        }
    }
}

// The game's screen, with our own plugin added to the ones Capacitor brings
class GameViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        if CloudSavePlugin.allowed { bridge?.registerPluginInstance(CloudSavePlugin()) }
        bridge?.registerPluginInstance(FullGameUnlockPlugin())
    }
}
