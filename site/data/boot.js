(function () {
  const pairs = [
    ["ETF_DATA_COMPRESSED", "ETF_DATA"],
    ["HUB_DATA_COMPRESSED", "HUB_DATA"],
    ["SECTOR_RATIO_COMPRESSED", "SECTOR_RATIO"]
  ];
  for (const [compressed, target] of pairs) {
    if (window[compressed] && window.LZString) {
      try {
        window[target] = JSON.parse(LZString.decompressFromBase64(window[compressed]));
      } catch (err) {
        console.error("Failed to decode " + target, err);
      }
    }
  }
})();
