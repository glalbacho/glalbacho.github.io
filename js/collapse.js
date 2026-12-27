(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function setup(details) {
    var summary = details.querySelector("summary");
    if (!summary) return;

    var wrapper = document.createElement("div");
    wrapper.className = "collapse-content";
    while (summary.nextSibling) {
      wrapper.appendChild(summary.nextSibling);
    }
    details.appendChild(wrapper);

    var animating = false;

    summary.addEventListener("click", function (event) {
      if (animating) {
        event.preventDefault();
        return;
      }
      if (reduceMotion.matches || typeof wrapper.animate !== "function") return;

      var closing = details.open;
      if (!closing) details.open = true;
      var height = wrapper.getBoundingClientRect().height + "px";
      if (height === "0px") {
        details.open = !closing;
        event.preventDefault();
        return;
      }

      event.preventDefault();
      animating = true;
      if (closing) details.classList.add("is-closing");

      var animation = wrapper.animate(
        {
          height: closing ? [height, "0px"] : ["0px", height],
          overflow: ["hidden", "hidden"]
        },
        { duration: 250, easing: "ease", fill: "both" }
      );

      function finish() {
        details.open = !closing;
        details.classList.remove("is-closing");
        animation.cancel();
        animating = false;
      }
      animation.finished.then(finish, finish);
    });
  }

  function init() {
    document.querySelectorAll("details.collapse, details.abstract").forEach(setup);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
