(function () {
  const ICON_URL = new URL("/IMG_0180.jpeg", window.location.origin).href;
  const APP_NAME = "Bit Nibbler";
  const SHORT_NAME = "Bit Nibbler";

  let appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
  if (!appleIcon) {
    appleIcon = document.createElement("link");
    appleIcon.rel = "apple-touch-icon";
    document.head.appendChild(appleIcon);
  }
  appleIcon.href = ICON_URL;

  const img = new Image();
  img.onload = function () {
    const size = `${img.naturalWidth}x${img.naturalHeight}`;
    const manifestData = {
      name: APP_NAME,
      short_name: SHORT_NAME,
      start_url: window.location.href,
      scope: "/",
      display: "standalone",
      background_color: "#000000",
      theme_color: "#000000",
      icons: [
        {
          src: ICON_URL,
          sizes: size,
          type: "image/jpeg"
        }
      ]
    };

    const blob = new Blob([JSON.stringify(manifestData)], {
      type: "application/manifest+json"
    });
    const manifestUrl = URL.createObjectURL(blob);

    let manifestLink = document.querySelector('link[rel="manifest"]');
    if (!manifestLink) {
      manifestLink = document.createElement("link");
      manifestLink.rel = "manifest";
      document.head.appendChild(manifestLink);
    }
    manifestLink.href = manifestUrl;
  };
  img.src = ICON_URL;
})();
