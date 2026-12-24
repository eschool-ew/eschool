package com.englishwithprince.eschool;

public class Application extends android.app.Application {
  @Override
  public void onCreate() {
      super.onCreate();
      android.content.SharedPreferences sp = getSharedPreferences("eschool", MODE_PRIVATE);
      if (sp.getInt("ver", 0) != BuildConfig.VERSION_CODE) {
          CrashLog.file(this).delete();
          sp.edit().putInt("ver", BuildConfig.VERSION_CODE).apply();
      }
      final Thread.UncaughtExceptionHandler previous = Thread.getDefaultUncaughtExceptionHandler();
      Thread.setDefaultUncaughtExceptionHandler((thread, error) -> {
          CrashLog.save(getApplicationContext(), error);
          if (previous != null) previous.uncaughtException(thread, error);
      });
  }
}
