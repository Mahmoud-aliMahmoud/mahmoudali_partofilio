(function () {
    var nav = document.getElementById("site-nav");
    var toggle = document.querySelector(".nav-toggle");
    var headerInner = document.querySelector(".header-inner");
    var yearEl = document.getElementById("year");
  
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    if (nav && toggle && headerInner) {
      var links = nav.querySelectorAll("a");
  
      function setOpen(open) {
        var rtl = document.documentElement.getAttribute("dir") === "rtl";
        nav.classList.toggle("is-open", open);
        headerInner.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute(
          "aria-label",
          open
            ? rtl
              ? "إغلاق القائمة"
              : "Close menu"
            : rtl
              ? "فتح القائمة"
              : "Open menu"
        );
      }
  
      toggle.addEventListener("click", function () {
        setOpen(!nav.classList.contains("is-open"));
      });
  
      links.forEach(function (link) {
        link.addEventListener("click", function () {
          if (window.matchMedia("(max-width: 767px)").matches) {
            setOpen(false);
          }
        });
      });
    }
  })();