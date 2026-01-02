// انتخاب عناصر داخل خود header.ejs
const links_bar = document.getElementById("links-bar");
const links_bar_border = document.getElementById("header2");
const barButton = document.querySelector('.bar-button');

// دکمه باز/بسته کردن منوی موبایل
function links_bar_function() {
    if (links_bar) {
        links_bar.classList.toggle("links-bar-visibility");
    }
}

// مدیریت مخفی شدن نوار هنگام اسکرول
let lastScroll = window.scrollY;

window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;

    if (currentScroll > lastScroll && currentScroll > 50) {
        links_bar.classList.add("hide-nav");
        links_bar_border.classList.add("links_bar_border");
    } else if (window.scrollY === 0) {
        links_bar.classList.remove("hide-nav");
        links_bar_border.classList.remove("links_bar_border");

    }

    lastScroll = currentScroll <= 0 ? 0 : currentScroll;
});

// اتصال دکمه به تابع
if (barButton) {
    barButton.onclick = links_bar_function;
}


//دیاگرام فاز 14 مپ تصویر===============================


document.addEventListener("DOMContentLoaded", () => {
  const img = document.getElementById("diagram-img");
  const areas = img.useMap
    ? document.querySelectorAll(`map[name="${img.useMap.slice(1)}"] area`)
    : [];

  if (!img || !areas.length) return;

  // ذخیره مختصات اصلی
  areas.forEach(area => {
    area.dataset.originalCoords = area.coords;
  });

  function resizeMap() {
    const naturalWidth = img.naturalWidth;
    const naturalHeight = img.naturalHeight;
    const currentWidth = img.clientWidth;
    const currentHeight = img.clientHeight;

    const scaleX = currentWidth / naturalWidth;
    const scaleY = currentHeight / naturalHeight;

    areas.forEach(area => {
      const originalCoords = area.dataset.originalCoords
        .split(',')
        .map(Number);

      const scaledCoords = originalCoords.map((coord, index) => {
        return index % 2 === 0
          ? Math.round(coord * scaleX)
          : Math.round(coord * scaleY);
      });

      area.coords = scaledCoords.join(',');
    });
  }

  // وقتی تصویر کامل لود شد
  img.addEventListener("load", resizeMap);

  // هنگام تغییر سایز صفحه
  window.addEventListener("resize", resizeMap);
});



