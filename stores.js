// Where to download Bagha. Paste the real store links here once the app is live;
// every download button on the site (and the /get/ link for your bio) updates automatically.
window.BAGHA_STORES = {
  android: '', // e.g. https://play.google.com/store/apps/details?id=com.cultureclashfamily.bagha
  ios: 'https://apps.apple.com/gb/app/id6850563488',
  preview: 'app/',
  applePT: '', // Apple provider token (App Store Connect > Analytics > Campaigns); lets Apple count downloads per page // the free lesson in the browser, used while the apps aren't out yet
};
window.baghaPlatform = () => /android/i.test(navigator.userAgent) ? 'android' : /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios' : 'other';

// App Store link tagged with where the visitor came from, so App Store Connect shows downloads per page.
window.baghaIos = (ct) => {
  const S = window.BAGHA_STORES || {};
  if (!S.ios || !S.applePT) return S.ios;
  const c = String(ct || 'site').toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 40);
  return S.ios + (S.ios.includes('?') ? '&' : '?') + `pt=${S.applePT}&ct=${c}&mt=8`;
};
