/* ============================================================================
 * CANDY FRUIT CRUSH — CENTRALIZED ADMOB ADS CONFIGURATION
 * ============================================================================
 * BAS YAHI EK FILE EDIT KARNI HAI APNE REAL ADMOB ADS LAGANE KE LIYE!
 * (Only edit this ONE file to switch from Google Test Ads to your Real Ads.)
 *
 * Step 1: Replace the 4 Google Test IDs below with your real AdMob IDs.
 * Step 2: Change `testMode: true` to `testMode: false` before Play Store release.
 * Step 3: Push to GitHub — GitHub Actions will automatically put `appId` into
 *         AndroidManifest.xml and build your fresh Android APK!
 * ============================================================================ */

window.ADMOB_CONFIG = {
  // 1) AdMob App ID (from AdMob Console -> App Settings -> App ID)
  appId: 'ca-app-pub-3940256099942544~3347511713',

  // 2) Bottom Banner Ad Unit ID (shown at bottom of screen)
  bannerId: 'ca-app-pub-3940256099942544/6300978111',

  // 3) Interstitial Ad Unit ID (full-screen ad between levels)
  interstitialId: 'ca-app-pub-3940256099942544/1033173712',

  // 4) Rewarded Video Ad Unit ID (+5 Moves, +2 Lives, 2x Coins, Bonus Spin)
  rewardedId: 'ca-app-pub-3940256099942544/5224354917',

  // Show Interstitial Ad after every N levels (recommended: 2 or 3)
  interstitialEvery: 2,

  // Turn bottom Banner Ad ON (true) or OFF (false)
  bannerEnabled: true,

  // KEEP true while testing on your phone! Change to false for Play Store release.
  testMode: true
};
