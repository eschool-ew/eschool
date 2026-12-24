package com.englishwithprince.eschool;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;
import java.io.File;
import java.io.FileInputStream;

/** Shows the saved error so it can be sent to Prince on WhatsApp. */
public class CrashActivity extends Activity {
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        String text = "";
        try {
            File f = CrashLog.file(this);
            byte[] buf = new byte[(int) f.length()];
            FileInputStream in = new FileInputStream(f);
            int n = in.read(buf); in.close();
            text = new String(buf, 0, Math.max(n, 0), "UTF-8");
        } catch (Throwable ignored) {}
        final String report = text;
        int pad = (int) (16 * getResources().getDisplayMetrics().density);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.parseColor("#0B2554"));
        root.setPadding(pad, pad * 2, pad, pad);

        TextView title = new TextView(this);
        title.setText("E-School had a problem 😔\nPlease send this report to Prince.");
        title.setTextColor(Color.WHITE);
        title.setTextSize(18);
        title.setGravity(Gravity.CENTER);
        root.addView(title);

        Button send = new Button(this);
        send.setText("Send report on WhatsApp");
        send.setOnClickListener(v -> {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW,
                        Uri.parse("https://wa.me/221781507271?text=" + Uri.encode("E-School error:\n" + report))));
            } catch (Throwable e) { copy(report); }
        });
        root.addView(send);

        Button copyBtn = new Button(this);
        copyBtn.setText("Copy report");
        copyBtn.setOnClickListener(v -> copy(report));
        root.addView(copyBtn);

        Button retry = new Button(this);
        retry.setText("Open E-School again");
        retry.setOnClickListener(v -> {
            CrashLog.file(this).delete();
            startActivity(new Intent(this, LauncherActivity.class));
            finish();
        });
        root.addView(retry);

        TextView body = new TextView(this);
        body.setText(report);
        body.setTextColor(Color.parseColor("#C9D6F2"));
        body.setTextSize(11);
        body.setTextIsSelectable(true);
        ScrollView sv = new ScrollView(this);
        sv.addView(body);
        root.addView(sv, new LinearLayout.LayoutParams(-1, 0, 1f));
        setContentView(root);
    }

    private void copy(String s) {
        ClipboardManager cm = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
        cm.setPrimaryClip(ClipData.newPlainText("E-School error", s));
        Toast.makeText(this, "Copied", Toast.LENGTH_SHORT).show();
    }
}
