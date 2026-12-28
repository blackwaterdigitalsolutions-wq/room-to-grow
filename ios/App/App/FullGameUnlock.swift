import Capacitor
import Foundation
import StoreKit

// StoreKit 2 non-consumable full-game unlock for the iOS app (#419).
// The web version never loads this plugin and stays free.
// Product ID is drafted in App Store Connect with Family Sharing enabled.
@objc(FullGameUnlockPlugin)
public class FullGameUnlockPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "FullGameUnlockPlugin"
    public let jsName = "FullGameUnlock"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "status", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "purchase", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "restore", returnType: CAPPluginReturnPromise)
    ]

    static let productId = "com.blackwaterdigitalsolutions.inncharge.unlock"
    private var updatesTask: Task<Void, Never>?

    public override func load() {
        super.load()
        updatesTask = Task.detached(priority: .background) {
            for await update in Transaction.updates {
                guard case .verified(let tx) = update else { continue }
                if tx.productID == Self.productId {
                    await tx.finish()
                    let owned = await Self.checkEntitlement()
                    self.notifyListeners("unlockChanged", data: ["owned": owned])
                }
            }
        }
    }

    deinit {
        updatesTask?.cancel()
    }

    @objc func status(_ call: CAPPluginCall) {
        Task {
            let owned = await Self.checkEntitlement()
            var out: [String: Any] = ["owned": owned]
            if let product = try? await Product.products(for: [Self.productId]).first {
                out["price"] = product.displayPrice
                out["title"] = product.displayName
            }
            call.resolve(out)
        }
    }

    @objc func purchase(_ call: CAPPluginCall) {
        Task {
            do {
                guard let product = try await Product.products(for: [Self.productId]).first else {
                    call.resolve(["owned": await Self.checkEntitlement(), "state": "unavailable"])
                    return
                }
                let result = try await product.purchase()
                switch result {
                case .success(let verification):
                    switch verification {
                    case .verified(let tx):
                        await tx.finish()
                        call.resolve(["owned": tx.productID == Self.productId, "state": "purchased", "price": product.displayPrice])
                    case .unverified:
                        call.resolve(["owned": false, "state": "unverified"])
                    }
                case .userCancelled:
                    call.resolve(["owned": false, "state": "cancelled"])
                case .pending:
                    call.resolve(["owned": false, "state": "pending"])
                @unknown default:
                    call.resolve(["owned": false, "state": "unknown"])
                }
            } catch {
                call.reject(error.localizedDescription, "purchase_failed")
            }
        }
    }

    @objc func restore(_ call: CAPPluginCall) {
        Task {
            do {
                try await AppStore.sync()
                let owned = await Self.checkEntitlement()
                call.resolve(["owned": owned])
            } catch {
                // Offline or cancelled App Store sync: still report locally cached entitlement.
                let owned = await Self.checkEntitlement()
                call.resolve(["owned": owned, "error": error.localizedDescription])
            }
        }
    }

    private static func checkEntitlement() async -> Bool {
        for await result in Transaction.currentEntitlements {
            guard case .verified(let tx) = result else { continue }
            if tx.productID == productId && tx.revocationDate == nil {
                return true
            }
        }
        return false
    }
}
