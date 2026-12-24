package com.englishwithprince.eschool;

public class Application extends android.app.Application {
  @Override
  public void onCreate() {
      super.onCreate();
      final Thread.UncaughtExceptionHandler previous = Thread.getDefaultUncaughtExceptionHandler();
      Thread.setDefaultUncaughtExceptionHandler((thread, error) -> {
          CrashLog.save(getApplicationContext(), error);
          if (previous != null) previous.uncaughtException(thread, error);
      });
  }
}
