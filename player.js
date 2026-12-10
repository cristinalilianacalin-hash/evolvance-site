/* Video lightbox: plays a YouTube video over the page with a visible X, Esc and click-outside to close. */
(function () {
  var css = ".cvp{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(7,31,38,.94);animation:cvpin .18s ease}" +
    "@keyframes cvpin{from{opacity:0}to{opacity:1}}" +
    ".cvp-box{position:relative;background:#000;border-radius:14px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6)}" +
    ".cvp-box.s{height:min(88vh,calc(92vw*16/9));aspect-ratio:9/16;max-width:92vw}" +
    ".cvp-box.l{width:min(94vw,1100px);aspect-ratio:16/9}" +
    ".cvp-box iframe{position:absolute;inset:0;width:100%;height:100%;border:0}" +
    ".cvp-x{position:fixed;top:14px;right:14px;z-index:2;width:46px;height:46px;border-radius:50%;border:1px solid rgba(159,211,180,.7);background:rgba(7,31,38,.9);color:#fff;font:400 30px/1 system-ui,sans-serif;cursor:pointer;display:grid;place-items:center;padding:0}" +
    ".cvp-x:hover,.cvp-x:focus-visible{background:#9fd3b4;color:#071f26;outline:none}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var cur = null;
  function close() {
    if (!cur) return;
    document.removeEventListener("keydown", cur.key, true);
    document.body.style.overflow = cur.ov;
    cur.el.remove();
    var o = cur.opener; cur = null;
    if (o && o.focus) try { o.focus(); } catch (e) {}
  }
  window.cvPlayer = {
    open: function (id, title, isLong, opener) {
      close();
      var el = document.createElement("div");
      el.className = "cvp"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", title || "Video");
      var box = document.createElement("div"); box.className = "cvp-box " + (isLong ? "l" : "s");
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1&rel=0";
      f.title = title || "Video"; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
      box.appendChild(f);
      var x = document.createElement("button"); x.type = "button"; x.className = "cvp-x"; x.setAttribute("aria-label", "Close video"); x.innerHTML = "&times;";
      x.addEventListener("click", close);
      el.appendChild(box); el.appendChild(x);
      el.addEventListener("click", function (e) { if (e.target === el) close(); });
      var key = function (e) { if (e.key === "Escape") { e.preventDefault(); close(); } else if (e.key === "Tab") { e.preventDefault(); x.focus(); } };
      document.addEventListener("keydown", key, true);
      cur = { el: el, key: key, opener: opener, ov: document.body.style.overflow };
      document.body.style.overflow = "hidden";
      document.body.appendChild(el);
      x.focus();
    }
  };
})();
