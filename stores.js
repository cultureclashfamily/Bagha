// Where to download Bagha. Paste the real store links here once the app is live;
// every download button on the site (and the /get/ link for your bio) updates automatically.
window.BAGHA_STORES = {
  android: '', // e.g. https://play.google.com/store/apps/details?id=com.cultureclashfamily.bagha
  ios: '',     // e.g. https://apps.apple.com/gb/app/bagha/id0000000000
  preview: 'app/', // the free lesson in the browser, used while the apps aren't out yet
};
window.baghaPlatform = () => /android/i.test(navigator.userAgent) ? 'android' : /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios' : 'other';
