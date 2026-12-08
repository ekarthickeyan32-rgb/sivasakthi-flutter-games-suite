# Bubble Shooter Game - Work Memory

This document tracks all the modifications, bug fixes, and improvements made to the Android Bubble Shooter game project to prepare it for Play Store deployment.

## 1. Magic Wand (Canon) Bug Fix
- **Issue:** The user had replaced the canon bubble with a "magic wand" image. The wand had a checkered background instead of being transparent, and the wand image was excessively large and caused multiple "fox" sprites to tile incorrectly over the game board.
- **Solution:** Restored the canon to shoot normal bubbles (`throw_png` mapping in `game-min.js`), fixed the scale from `1` back to `0.3`, and correctly aligned its positioning on the screen.

## 2. Chinese Language Text 
- **Issue:** Chinese text would occasionally appear in the game (e.g., "You Win", "Task Complete").
- **Solution:** Investigated and discovered that the Chinese words are not text strings but are baked directly into the game's image files (`res.png` sprite sheets). They are part of the original Egret Engine base graphics. To fully translate the game into English or Tamil, those specific images need to be manually edited/redesigned.

## 3. AdMob Ads Not Displaying
- **Issue:** Neither original nor test ads were showing in the game.
- **Root Cause 1:** The `MainActivity.java` contained deprecated GDPR Consent Form code that was failing to load or hanging on initialization, completely blocking the AdMob plugin from initializing.
- **Root Cause 2:** The game's `index.html` structure caused the layout to push the banner off-screen or underneath the canvas.
- **Solution:** 
  - Completely removed the deprecated GDPR Consent code block from `MainActivity.java` to allow AdMob to initialize normally.
  - Modified `admob_simple.js` and set `overlap: true` in `AdMob.createBanner()` so the banner natively floats on top of the webview content without being blocked by HTML elements.
  - Temporarily used Google's Official Test IDs to verify the fix, which succeeded.
  - Reverted back to the original publisher IDs (`ca-app-pub-6585152337515258/5745651819` and `ca-app-pub-6585152337515258/2170504351`) and set `isTesting: false` for production.

## Next Steps
- The code is currently set up with original production AdMob IDs. 
- The project is ready for building the Release APK/AAB for Google Play Store deployment.

## 4. Play Store Internal Testing Setup (Updated: Aug 12, 2026, 11:23 AM)
- **Status:** Internal testing release `1 (1.0.0)` is "Available to internal testers".
- **Issue:** Testers saw "App not available" when accessing the testing link.
- **Action Plan / Steps to Resolve:**
  1. **Submit Changes for Review:** Ensure all pending changes in the Play Console (such as the tester email list updates) are submitted by clicking the **"Submit changes for review"** button in the Publishing Overview.
  2. **Verify Tester Account:** Testers must be signed into the Google Play Store and Chrome browser with the exact Gmail address listed in the Console's email lists.
  3. **Opt-in Process:** Testers must open the opt-in link, click **"Become a Tester"**, and then download/update the app from the Play Store.


## 5. Target API Level மேம்படுத்தல் (Aug 13, 2026)
- **பிரச்சனை:** Google Play-யின் புதிய விதிகளின்படி, பழைய ஆண்ட்ராய்டு பதிப்பைக் குறிவைக்கும் செயலிக்கு எச்சரிக்கை வந்ததால், Target API Level-ஐ உயர்த்த வேண்டியிருந்தது.
- **தீர்வு:** 
  - `project.properties`, `CordovaLib/project.properties`, மற்றும் Gradle கோப்புகளில் Target SDK-ஐ `35` (Android 15) ஆகவும், Compile SDK-ஐ `29` ஆகவும் அமைத்தோம்.
  - வளங்கள் தொகுக்கும்போது (processReleaseResources) ஏற்பட்ட "Java heap space" நினைவகப் பிழையை நீக்க `gradle.properties` மூலம் JVM memory-ஐ 2GB ஆக உயர்த்தினோம்.

## 6. Play Store பதிப்பு குறியீடு (Version Code) பிழை திருத்தம் (Aug 13, 2026)
- **பிரச்சனை:** கூகுள் பிளே கன்சோலில் பதிவேற்றும்போது "Version code 2 has already been used" என்ற பிழை ஏற்பட்டது.
- **தீர்வு:** 
  - `AndroidManifest.xml` மற்றும் `config.xml` கோப்புகளில் பதிப்பு குறியீட்டை **3** ஆகவும் (`versionCode="3"`), பதிப்புப் பெயரை **1.0.2** ஆகவும் (`versionName="1.0.2"`) உயர்த்தினோம்.
  - புதிய பதிப்புடன் வெற்றிகரமாக `.aab` மற்றும் `.apk` பைல்கள் மீண்டும் கட்டமைக்கப்பட்டன.

## 7. Play Store Closed Testing Status Update (Aug 28, 2026)
- **Status:** The tester email list (Submission 2) was approved and published on Aug 28, 2026.
- **Observation:** The Play Console Dashboard showed "0 testers currently opted-in" even though testers had installed the app via the opt-in link. Additionally, the app is only accessible via the provided test link and not by directly searching on the Play Store.
- **Clarification / Explanation:** 
  - **Metrics Delay:** Google Play Console stats take 24 to 48 hours to update. A delay in the tester count updating from 0 is completely normal and expected.
  - **App Visibility:** Since the app is in Closed Testing (Alpha), it is intentionally hidden from public search on the Play Store and is only accessible via the opt-in link for whitelisted testers. This confirms the testing track is working exactly as intended.
  - **Next Step Requirement:** The testers must keep the app installed on their devices for 14 continuous days for the "Apply for Production" button to activate.

## 8. Indus Appstore Publishing & Errors (Sep 4, 2026)
- **Goal:** Publish the game on Indus Appstore.
- **Process Attempted:** Tried using "Google Play Synchronization" by creating a Service Account in Google Cloud and enabling the Google Play Android Developer API.
- **Issue 1 (Signature Mismatch):** The API connection succeeded, but pulling the APK from Google Play failed with a `Signature mismatch between versions` error. This is likely due to a conflict with an old draft APK previously uploaded to Indus Appstore.
- **Issue 2 (Package Name Locked):** To resolve the signature issue, the old draft app was deleted from the Indus Appstore to start fresh. However, manually uploading the new APK resulted in the error: `Package name 'com.sivasakthi.BubbleBlaster' is already registered with a different app`.
- **Root Cause:** The Indus Appstore database has a soft-delete bug. Deleting the draft app from the developer console UI does not fully release the package name from their backend.
- **Next Steps / Solution:** A support request needs to be sent to Indus Appstore Developer Support (via Help Center or Email) to manually release the package name `com.sivasakthi.BubbleBlaster` from their servers. Once cleared, the manual APK upload can be completed.
