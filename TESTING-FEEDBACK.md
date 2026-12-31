# E-School closed test: tester feedback and changes
Used to answer Google's production-access questions. Closed test started 24–25 Dec 2026 (12+ testers opted in on 25 Dec; 17 testers by evening, all joined the same day). Testers: Prince's English students and contacts, recruited by WhatsApp, on Samsung, Tecno, Xiaomi and other Android phones.

## 0. What testers liked
| Date | What testers said |
|---|---|
| 29 Dec | (Prince's idea, from testing) Stories had no exercises | Added Practice after each story: read sentences out loud with the microphone (words turn green/red, score) + quick questions, in Wolof and French. Story 1 first. |
| 29 Dec | Some testers used to mix up English verbs and their meanings; with the app they understand them all, because the translation is in Wolof, their native language. They said this app is really important and should have come much earlier. |
| 29 Dec | All testers are talking about the lessons: very important and helpful, they help a lot, and they teach what people really need in everyday life. |
| 28 Dec | The guided tour is really important and helpful for new users. |
| 24–28 Dec | The app is rare and important (no other app teaches English in Wolof and French); organized, professional, helpful and easy; the pronunciation audio and Prince's Wolof audio; the exercises keep them focused; the star button to save sentences. |

## 1. Feedback from testers (most useful first)
| Date | What testers said | Change made |
|---|---|---|
| 31 Dec | The voice in the story Practice was too fast; they couldn't catch the sentence before their turn | All 50 Practice sentences redone in a slower female voice (Prince chose the slowest of 4 speeds) |
| 30 Dec | On a Tecno Spark 9, the Practice button was missing at the end of Part 5 of the stories (video sent) | The phone was showing an old saved copy of the app. Tester cleared Chrome's cache and got the new version. Added an automatic update check (old copies reload the newest version) and a version number in Settings. |
| 30 Dec | Opening the app without internet showed only a "no internet" page | The app now saves itself on the phone (about 1 MB) and opens normally without internet; downloaded lessons and stories work, the others are greyed out. |
| 30 Dec | "Jéemaatal" (retry) seemed to do nothing without internet | The button now checks the connection, shows "Maa ngi seet…", and explains if there is still no internet. |
| 29 Dec | Dragging down on a screen made the app close and reopen | Turned off pull-to-refresh, so dragging down only scrolls and never reloads the app. |
| 28 Dec | The guided tour is very helpful for new users; make it more professional and explain every option | New tour on 9 screens (welcome card, progress bar, Back button), covering every feature, including Prince's Wolof audio, in Wolof + the app language. |
| 28 Dec | Section titles between example sentences were only in English and French; testers wanted Wolof too | Every section title now shows English, then Wolof (blue) and French (grey), in all lessons and future ones. |
| 28 Dec | After opening a lesson (e.g. Lesson 10) and going back, the list jumped to the top | Back now returns to the exact scroll position on every screen (lessons, stories, home, settings…). |
| 27 Dec | Exercise questions used words that were not in the lesson, so learners could not understand them | Exercises now use only the lesson's own words and sentences, with Wolof hints; exercises also became more fun (progress bar, cheers in English and Wolof, streaks, stars). |
| 25 Dec | The phone's back button closed the app from any screen | Back now goes one screen back; only Home closes the app. |
| Dec | Suggested greetings that change with the time of day, in English and Wolof | Home now greets by time: Good morning (Jàmm nga fanaane?), Good afternoon (Naka bëccëg gi?), Good evening (Naka ngoon gi?), Good night (Naka guddi gi?). |
| 25 Dec | On a phone without Google Chrome, the app opened inside another browser (with its address bar) | Version 1.0.4 opens E-School inside the app itself when Chrome is missing (WebView fallback). |
| 25 Dec | Tapped "Allow" for notifications, but they stayed blocked (phone-level block) | App now explains how to allow notifications in phone settings (EN/FR/ES/IT/AR). |
| 25 Dec | On one phone, the app sometimes closes on first open, then works | Under investigation; Android vitals monitored. |

## 2. Found and fixed during testing
| Date | Finding | Change made |
|---|---|---|
| 24 Dec | App closed immediately on launch (Samsung, Android 17) | In-app crash reporter (1.0.1); fixed code shrinking (1.0.2) and a missing Android component (1.0.3). Opens on all phones. |
| 24–25 Dec | Address bar showed at the top of the app | Added Google Play signing keys to Digital Asset Links; app opens full screen. |
| 25 Dec | Word-of-the-day notifications were not arriving | Fixed the notification audience; delivered daily at 08:07. |
| 25 Dec | Wrong Wolof for "It was good." in Lesson 1 | Corrected to "Jàmm rekk kay." |
| 25 Dec | Logo screen shown before the opening animation | Prepared 1.0.4 with a plain opening screen (ships with production). |
| 24–25 Dec | New content during the test | Added Lessons 11–15 (Unit 2). |
