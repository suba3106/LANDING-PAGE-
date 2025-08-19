
var toggle = document.getElementById("navToggle");
var nav = document.getElementById("mainNav");
toggle.onclick = function () {
  if (nav.style.display === "block") {
    nav.style.display = "none";
  } else {
    nav.style.display = "block";
  }
};


var links = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < links.length; i++) {
  links[i].onclick = function (e) {
    e.preventDefault();
    var id = this.getAttribute("href");
    var target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      nav.style.display = "none";
    }
  };
}

// Simple counters
var counters = document.getElementsByClassName("value");
for (var j = 0; j < counters.length; j++) {
  (function (el) {
    var target = parseInt(el.getAttribute("data-target"));
    var count = 0;
    var step = Math.ceil(target / 100);
    var timer = setInterval(function () {
      count += step;
      el.innerText = count;
      if (count >= target) {
        el.innerText = target;
        clearInterval(timer);
      }
    }, 20);
  })(counters[j]);
}

var track = document.getElementById("speciesTrack");
var prev = document.getElementById("prevBtn");
var next = document.getElementById("nextBtn");

if (track) {
  prev.onclick = function () {
    track.scrollLeft -= 300;
  };
  next.onclick = function () {
    track.scrollLeft += 300;
  };
}
