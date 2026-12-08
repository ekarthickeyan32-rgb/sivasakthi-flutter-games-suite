var admobid = {};

if( /(android)/i.test(navigator.userAgent) ) {
  admobid = { // for Android
    banner: 'ca-app-pub-6585152337515258/3927273309',
    interstitial: 'ca-app-pub-6585152337515258/4562119582',
    rewardvideo: ''
  };
} else if(/(ipod|iphone|ipad)/i.test(navigator.userAgent)) {
  admobid = { // for iOS
    banner: '',
    interstitial: '',
    rewardvideo: ''
  };
} else {
  admobid = { // for Windows Phone
    banner: '',
    interstitial: '',
    rewardvideo: ''
  };
}

document.addEventListener('deviceready', function() {
  if (window.plugins && window.plugins.AdMob) {
    var admob = window.plugins.AdMob;
    
    // Create banner
    admob.createBannerView({
      publisherId: admobid.banner,
      isTesting: false,
      bannerAtTop: false
    });

    // Prepare interstitial
    admob.prepareInterstitial({
      interstitialAdId: admobid.interstitial,
      autoShow: true
    });
  }
}, false);
