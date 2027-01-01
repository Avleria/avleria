// Tells the visitor when this phone is too old or this is no Android phone. Nothing is stored or sent.
(function () {
  var note = document.getElementById("note"), get = document.getElementById("get");
  function say(text) { note.textContent = text; note.hidden = false; }
  if (!/Android/i.test(navigator.userAgent)) {
    say(/iPhone|iPad/i.test(navigator.userAgent)
      ? "Avleria is an Android app. It does not run on an iPhone or iPad."
      : "Open this page on your Android phone: avleria.github.io/download.html");
  } else if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(["platformVersion"]).then(function (v) {
      var n = parseInt(v.platformVersion, 10);
      if (n && n < 14) say("This phone has Android " + n + ". Avleria needs Android 14 or newer and cannot be installed here.");
    }).catch(function () {});
  }
  get.addEventListener("click", function () {
    setTimeout(function () { document.getElementById("steps").scrollIntoView({ behavior: "smooth" }); }, 400);
  });
})();
