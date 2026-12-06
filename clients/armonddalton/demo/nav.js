/* Phone menu toggle (the saved theme's own menu script is not part of the demo). */
(function () {
  function init() {
    [].forEach.call(document.querySelectorAll(".et_mobile_nav_menu .mobile_nav"), function (nav) {
      var bar = nav.querySelector(".mobile_menu_bar"); if (!bar || bar.dataset.adl) return;
      bar.dataset.adl = "1"; bar.setAttribute("role", "button"); bar.setAttribute("tabindex", "0"); bar.setAttribute("aria-label", "Menu");
      function toggle(e) { e.preventDefault(); e.stopPropagation(); var o = nav.classList.toggle("opened"); nav.classList.toggle("closed", !o); bar.setAttribute("aria-expanded", o ? "true" : "false"); }
      bar.addEventListener("click", toggle);
      bar.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") toggle(e); });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
