/* Cyber Lieutenant — easter eggs. Progress lives only in this browser (localStorage).
   The first time an egg is found, an anonymous "egg X found" ping goes to /api/egg. */
(function () {
  var EGGS = ["recon", "lost", "konami", "bunker", "vault", "signal"];
  var KEY = "cylt-eggs";

  function load() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }

  function updateStatus() {
    var n = load().length, el = document.querySelector(".sys-status");
    if (!el || !n) return;
    var base = el.getAttribute("data-base") || el.textContent;
    el.setAttribute("data-base", base);
    el.textContent = base + " · EGGS: " + n + "/" + EGGS.length;
  }

  function toast(n) {
    var t = document.createElement("a");
    t.className = "egg-toast";
    t.href = "/eggs/";
    t.textContent = "[ EGG FOUND · " + n + "/" + EGGS.length + " ] → stats";
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add("egg-toast--out"); }, 4500);
    setTimeout(function () { t.remove(); }, 5200);
  }

  function found(id) {
    if (EGGS.indexOf(id) < 0) return "unknown egg";
    var list = load();
    if (list.indexOf(id) >= 0) return "already found (" + list.length + "/" + EGGS.length + ")";
    list.push(id); save(list);
    toast(list.length); updateStatus();
    try {
      fetch("/api/egg", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: id }), keepalive: true });
    } catch (e) {}
    return "egg found: " + list.length + "/" + EGGS.length;
  }

  window.cylt = { claim: function (id) { return found(String(id || "").toLowerCase()); }, progress: function () { return load().length + "/" + EGGS.length; } };

  document.addEventListener("DOMContentLoaded", function () {
    updateStatus();
    // eggs that are found just by reaching a page (404, bunker, vault)
    var marks = document.querySelectorAll("[data-egg]");
    for (var i = 0; i < marks.length; i++) found(marks[i].getAttribute("data-egg"));

    // signal: triple-click "SYS: ONLINE" in the footer
    var st = document.querySelector(".sys-status");
    if (st) st.addEventListener("click", function (e) { if (e.detail === 3) found("signal"); });

    // konami: ↑↑↓↓←→←→BA turns the site green for this visit
    var seq = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"], pos = 0;
    document.addEventListener("keydown", function (e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = (k === seq[pos]) ? pos + 1 : (k === seq[0] ? 1 : 0);
      if (pos === seq.length) { pos = 0; document.body.classList.toggle("konami"); found("konami"); }
    });

    // stats page
    var box = document.getElementById("egg-stats");
    if (box) {
      fetch("/api/eggs").then(function (r) { return r.json(); }).then(function (d) {
        var mine = load(), rows = "", names = { recon: "EGG-01", lost: "EGG-02", konami: "EGG-03", bunker: "EGG-04", vault: "EGG-05", signal: "EGG-06" };
        EGGS.forEach(function (id) {
          rows += "<tr><td>" + names[id] + "</td><td>" + (mine.indexOf(id) >= 0 ? "FOUND" : "· · ·") + "</td><td>" + (d.counts && d.counts[id] || 0) + "</td></tr>";
        });
        box.innerHTML = "<table class='egg-table'><thead><tr><th>EGG</th><th>YOU</th><th>FOUND BY</th></tr></thead><tbody>" + rows + "</tbody></table>";
      }).catch(function () { box.textContent = "Stats offline. Try again later."; });
    }
  });
})();
