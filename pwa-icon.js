(function () {
  const ICON_PATH = "IMG_0180.jpeg"; // Update if in a subfolder, e.g. "./assets/IMG_0180.jpeg"
  const APP_NAME = "Bit Nibbler";
  const SHORT_NAME = "Bit Nibbler";

  // 1. Ensure apple-touch-icon exists and points to IMG_0180.jpeg
  let appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
  if (!appleIcon) {
    appleIcon = document.createElement("link");
    appleIcon.rel = "apple-touch-icon";
    document.head.appendChild(appleIcon);
  }
  appleIcon.href = ICON_PATH;

  // 2. Read actual image dimensions so manifest sizes match IMG_0180.jpeg
  const img = new Image();
  img.onload = function () {
    const size = `${img.naturalWidth}x${img.naturalHeight}`;
    const manifestData = {
      name: APP_NAME,
      short_name: SHORT_NAME,
      start_url: ".",
      display: "standalone",
      background_color: "#000000",
      theme_color: "#000000",
      icons: [
        {
          src: new URL(ICON_PATH, window.location.href).href,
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
  img.src = ICON_PATH;
})();
