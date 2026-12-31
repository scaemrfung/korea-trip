(function () {
  const trip = window.TRIP;
  const days = trip.days.concat([trip.extras]);
  const nav = document.getElementById("day-nav");
  const main = document.getElementById("days");
  const statusEl = document.getElementById("map-status");
  const koreaBtn = document.getElementById("fit-korea");
  const dayBtn = document.getElementById("fit-day");

  function naverUrl(item) {
    if (item && item.naverId) {
      return "https://m.place.naver.com/place/" + item.naverId + "/home?locale=en";
    }
    const query = typeof item === "string" ? item : (item && item.query) || "";
    return "https://m.place.naver.com/place/list?query=" + encodeURIComponent(query) + "&locale=en";
  }

  function flagBadges(flags) {
    return (flags || []).map(function (flag) {
      if (flag === "booked") return '<span class="badge booked">Booked</span>';
      if (flag === "not-booked") return '<span class="badge open">Not booked</span>';
      if (flag === "optional") return '<span class="badge optional">Optional</span>';
      if (flag === "must") return '<span class="badge must">Must</span>';
      if (flag === "backup") return '<span class="badge backup">Backup</span>';
      return "";
    }).join(" ");
  }

  function renderStop(stop, day) {
    const alts = (stop.alts || []).map(function (alt) {
      return '<li><a href="' + naverUrl(alt) + '" target="_blank" rel="noopener noreferrer">' + alt.name + "</a></li>";
    }).join("");
    return (
      '<article class="stop" id="stop-' + stop.id + '" data-stop="' + stop.id + '" data-day="' + day.id + '">' +
        '<div class="stop-head">' +
          (stop.time ? '<span class="stop-time">' + stop.time + "</span>" : "") +
          '<a class="place" href="' + naverUrl(stop) + '" target="_blank" rel="noopener noreferrer">' + stop.name + "</a>" +
          flagBadges(stop.flags) +
        "</div>" +
        (stop.note ? '<p class="stop-note">' + stop.note + "</p>" : "") +
        (alts ? '<ul class="alts">' + alts + "</ul>" : "") +
        '<p class="stop-meta">Naver Map: ' + stop.query + "</p>" +
      "</article>"
    );
  }

  days.forEach(function (day) {
    const chip = document.createElement("a");
    chip.href = "#day-" + day.id;
    chip.textContent = day.date.replace("Fri, ", "").replace("Sat, ", "").replace("Sun, ", "").replace("Mon, ", "").replace("Tue, ", "").replace("Wed, ", "").replace("Thu, ", "");
    chip.dataset.day = day.id;
    nav.appendChild(chip);

    const section = document.createElement("section");
    section.className = "day";
    section.id = "day-" + day.id;
    section.innerHTML =
      "<h2>" + day.date + " — " + day.title + "</h2>" +
      '<p class="day-pace">' + day.pace + "</p>" +
      day.stops.map(function (stop) { return renderStop(stop, day); }).join("");
    main.appendChild(section);
  });

  const map = L.map("map", { scrollWheelZoom: false });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  }).addTo(map);

  const markers = {};
  const koreaBounds = [];
  let activeDay = trip.days[1].id;

  function addMarker(stop, day) {
    if (stop.map === false || stop.lat == null || stop.lon == null) return;
    const marker = L.marker([stop.lat, stop.lon]).addTo(map);
    marker.bindPopup(
      "<strong>" + day.date + "</strong><br>" +
      '<a href="' + naverUrl(stop) + '" target="_blank" rel="noopener noreferrer">' + stop.name + "</a>"
    );
    marker.on("click", function () {
      focusStop(stop.id, true);
    });
    markers[stop.id] = { marker: marker, stop: stop, dayId: day.id };
    if (stop.lon > 120) koreaBounds.push([stop.lat, stop.lon]);
  }

  days.forEach(function (day) {
    day.stops.forEach(function (stop) { addMarker(stop, day); });
  });

  function setActiveDay(dayId) {
    activeDay = dayId;
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
      a.classList.toggle("active", a.dataset.day === dayId);
    });
    Object.keys(markers).forEach(function (id) {
      const item = markers[id];
      const show = dayId === "all" || item.dayId === dayId || (dayId !== "mar19" && dayId !== "mar29" && item.dayId !== "mar19" && item.dayId !== "mar29" && dayId === "korea");
      if (dayId === "korea") {
        if (item.stop.lon > 120) item.marker.addTo(map);
        else map.removeLayer(item.marker);
      } else if (item.dayId === dayId) {
        item.marker.addTo(map);
      } else {
        map.removeLayer(item.marker);
      }
    });
    const visible = Object.keys(markers).filter(function (id) { return map.hasLayer(markers[id].marker); }).length;
    statusEl.textContent = visible + " markers";
  }

  function fitKorea() {
    setActiveDay("korea");
    if (koreaBounds.length) map.fitBounds(koreaBounds, { padding: [24, 24] });
    koreaBtn.classList.add("active");
    dayBtn.classList.remove("active");
  }

  function fitDay(dayId) {
    setActiveDay(dayId);
    const pts = Object.keys(markers)
      .filter(function (id) { return markers[id].dayId === dayId; })
      .map(function (id) { return [markers[id].stop.lat, markers[id].stop.lon]; });
    if (pts.length === 1) map.setView(pts[0], 13);
    else if (pts.length) map.fitBounds(pts, { padding: [28, 28], maxZoom: 14 });
    dayBtn.classList.add("active");
    koreaBtn.classList.remove("active");
  }

  function focusStop(stopId, openNaver) {
    const el = document.getElementById("stop-" + stopId);
    document.querySelectorAll(".stop.highlight").forEach(function (node) { node.classList.remove("highlight"); });
    if (el) {
      el.classList.add("highlight");
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      const link = el.querySelector("a.place");
      if (link) link.focus({ preventScroll: true });
      if (openNaver && link) window.open(link.href, "_blank", "noopener");
    }
    const item = markers[stopId];
    if (item) {
      fitDay(item.dayId);
      item.marker.openPopup();
      map.panTo(item.marker.getLatLng());
    }
  }

  nav.addEventListener("click", function (event) {
    const link = event.target.closest("a");
    if (!link) return;
    fitDay(link.dataset.day);
  });
  koreaBtn.addEventListener("click", fitKorea);
  dayBtn.addEventListener("click", function () {
    const current = document.querySelector(".day-nav a.active");
    fitDay(current ? current.dataset.day : trip.days[1].id);
  });

  window.addEventListener("hashchange", function () {
    const hash = location.hash.replace("#", "");
    if (hash.indexOf("day-") === 0) fitDay(hash.slice(4));
    if (hash.indexOf("stop-") === 0) focusStop(hash.slice(5), false);
  });

  fitKorea();

  const backToTop = document.getElementById("back-to-top");
  const mapWrap = document.querySelector(".map-wrap");

  function updateBackToTop() {
    const pastMap = mapWrap
      ? mapWrap.getBoundingClientRect().bottom < 72
      : window.scrollY > 480;
    backToTop.hidden = !pastMap;
  }

  backToTop.addEventListener("click", function () {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  window.addEventListener("resize", updateBackToTop);
  updateBackToTop();

  window.TRIP_APP = {
    naverUrl: naverUrl,
    focusStop: focusStop,
    markerCount: function () { return Object.keys(markers).length; },
    stopCount: function () {
      return days.reduce(function (n, day) { return n + day.stops.length; }, 0);
    }
  };
})();
