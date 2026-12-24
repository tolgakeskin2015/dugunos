package com.dugunos.app;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.ContactsContract.CommonDataKinds.Phone;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Uygulamaya özel özellikler. Site tarafındaki karşılığı: src/components/native/plugins.ts */
@CapacitorPlugin(name = "Dugun")
public class DugunPlugin extends Plugin {

    /**
     * Telefonun kendi kişi seçme ekranını açar. Rehber izni istenmez: Android yalnızca seçilen kişinin bilgisini verir.
     */
    @PluginMethod
    public void pickContacts(PluginCall call) {
        startActivityForResult(call, new Intent(Intent.ACTION_PICK, Phone.CONTENT_URI), "contactPicked");
    }

    @ActivityCallback
    private void contactPicked(PluginCall call, ActivityResult result) {
        if (call == null) {
            return;
        }
        JSArray contacts = new JSArray();
        Uri uri = result.getResultCode() == Activity.RESULT_OK && result.getData() != null ? result.getData().getData() : null;
        if (uri != null) {
            String[] columns = { Phone.DISPLAY_NAME, Phone.NUMBER };
            try (Cursor cursor = getContext().getContentResolver().query(uri, columns, null, null, null)) {
                if (cursor != null && cursor.moveToFirst()) {
                    JSObject contact = new JSObject();
                    contact.put("name", cursor.getString(0));
                    contact.put("phone", cursor.getString(1));
                    contacts.put(contact);
                }
            } catch (RuntimeException e) {
                call.reject("Kişi okunamadı", e);
                return;
            }
        }
        call.resolve(new JSObject().put("contacts", contacts));
    }

    /** Sayfayı telefonun yazdırma ekranına gönderir; oradan PDF olarak da kaydedilir. */
    @PluginMethod
    public void print(PluginCall call) {
        String title = call.getString("title", "DüğünOS");
        getActivity().runOnUiThread(() -> {
            PrintManager printer = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
            if (printer == null) {
                call.unavailable("Yazdırma bu telefonda yok");
                return;
            }
            printer.print(title, getBridge().getWebView().createPrintDocumentAdapter(title), new PrintAttributes.Builder().build());
            call.resolve();
        });
    }

    /** google-services.json eklenmeden derlenen sürümde bildirim eklentisi çağrılmamalıdır. */
    @PluginMethod
    public void pushConfigured(PluginCall call) {
        int id = getContext().getResources().getIdentifier("google_app_id", "string", getContext().getPackageName());
        call.resolve(new JSObject().put("value", id != 0));
    }
}
