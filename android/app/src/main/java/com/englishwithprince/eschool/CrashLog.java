package com.englishwithprince.eschool;

import android.content.Context;
import android.os.Build;
import java.io.File;
import java.io.FileOutputStream;
import java.io.PrintWriter;
import java.io.StringWriter;

/** Saves the last crash so the app can show it on the next launch. */
public final class CrashLog {
    private CrashLog() {}

    static File file(Context c) { return new File(c.getFilesDir(), "last_crash.txt"); }

    static void save(Context c, Throwable t) {
        try {
            StringWriter sw = new StringWriter();
            t.printStackTrace(new PrintWriter(sw));
            String info = "E-School " + BuildConfig.VERSION_NAME + " (" + BuildConfig.VERSION_CODE + ")\n"
                    + Build.MANUFACTURER + " " + Build.MODEL + " · Android " + Build.VERSION.RELEASE
                    + " (SDK " + Build.VERSION.SDK_INT + ")\n\n" + sw;
            FileOutputStream out = new FileOutputStream(file(c));
            out.write(info.getBytes("UTF-8"));
            out.close();
        } catch (Throwable ignored) {}
    }
}
