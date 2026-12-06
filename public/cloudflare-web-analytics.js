const beacon = document.createElement("script");

beacon.type = "module";
beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
beacon.dataset.cfBeacon = JSON.stringify({
  token: "893024a1dc134dc99d6ef923302977f8",
});

document.head.appendChild(beacon);
