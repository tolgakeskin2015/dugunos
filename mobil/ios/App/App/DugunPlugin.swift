import Capacitor
import ContactsUI
import UIKit

/// Uygulamaya özel özellikler. Site tarafındaki karşılığı: src/components/native/plugins.ts
@objc(DugunPlugin)
class DugunPlugin: CAPPlugin, CAPBridgedPlugin, CNContactPickerDelegate {
    let identifier = "DugunPlugin"
    let jsName = "Dugun"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "pickContacts", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "print", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pushConfigured", returnType: CAPPluginReturnPromise)
    ]

    private var contactCall: CAPPluginCall?

    /// Telefonun kendi kişi seçme ekranını açar. Rehber izni istenmez: uygulama yalnızca seçilen kişileri görür.
    @objc func pickContacts(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard self.contactCall == nil, let host = self.bridge?.viewController else {
                call.reject("Kişi ekranı açılamadı")
                return
            }
            self.contactCall = call
            let picker = CNContactPickerViewController()
            picker.delegate = self
            picker.displayedPropertyKeys = [CNContactPhoneNumbersKey]
            host.present(picker, animated: true)
        }
    }

    func contactPicker(_ picker: CNContactPickerViewController, didSelect contacts: [CNContact]) {
        finish(contacts.map { contact in
            let name = CNContactFormatter.string(from: contact, style: .fullName) ?? contact.organizationName
            return ["name": name, "phone": contact.phoneNumbers.first?.value.stringValue ?? NSNull()]
        })
    }

    func contactPickerDidCancel(_ picker: CNContactPickerViewController) {
        finish([])
    }

    private func finish(_ contacts: [JSObject]) {
        contactCall?.resolve(["contacts": contacts])
        contactCall = nil
    }

    /// Sayfayı telefonun yazdırma ekranına gönderir; oradan PDF olarak da kaydedilir.
    @objc func print(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let webView = self.bridge?.webView else {
                call.reject("Sayfa hazır değil")
                return
            }
            let info = UIPrintInfo(dictionary: nil)
            info.jobName = call.getString("title") ?? "DüğünOS"
            let controller = UIPrintInteractionController.shared
            controller.printInfo = info
            controller.printFormatter = webView.viewPrintFormatter()
            controller.present(animated: true)
            call.resolve()
        }
    }

    /// GoogleService-Info.plist eklenmeden derlenen sürümde bildirim eklentisi çağrılmamalıdır.
    @objc func pushConfigured(_ call: CAPPluginCall) {
        call.resolve(["value": Bundle.main.path(forResource: "GoogleService-Info", ofType: "plist") != nil])
    }
}
