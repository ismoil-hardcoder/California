const modeBtn = document.getElementById("mode-btn");
const body = document.body;
const searchIcon = document.getElementById("search-icon");
const modeIcon = document.getElementById("mode-icon");

modeBtn.addEventListener("click", function () {
  // Avval classni o'zgartiramiz
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    // DARK MODE bo'lsa
    modeIcon.src = "./images/light.svg"; // quyosh rasmi
    searchIcon.src = "./images/search2.svg"; // oq logo
  } else {
    // LIGHT MODE bo'lsa
    modeIcon.src = "./images/dark.svg"; // oy rasmi
    searchIcon.src = "./images/search1.svg"; // qora logo
  }
});

const logoImg = document.getElementById("logo-img");

function updateLogo() {
  if (document.body.classList.contains("dark")) {
    logoImg.src = "./images/clifornia-white.png"; // dark holatda oq
  } else {
    logoImg.src = "./images/clifornia-black.png"; // light holatda qora
  }
}

// dark rejim o'zgarganda logoni yangilash:
updateLogo();

// Agar sening dark tugmang `#mode-btn` bo‘lsa:
document.getElementById("mode-btn").addEventListener("click", updateLogo);

function openNavbar() {
  document.getElementById("navbar-responsive").style.left = "0";
  // document.getElementById("navbar-responsive").style.top = "0";
}
function closeNavbar() {
  document.getElementById("navbar-responsive").style.left = "-100%";
  // document.getElementById("navbar-responsive").style.top = "-100%";
}

document.getElementById("navbar-open").addEventListener("click", openNavbar);
document.getElementById("navbar-close").addEventListener("click", closeNavbar);

// script.js
document.addEventListener("DOMContentLoaded", function () {
  const backToTopButton = document.getElementById("back-to-top");

  // Scroll hodisasini tinglash
  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      backToTopButton.style.display = "block"; // Tugmani ko'rsatish
    } else {
      backToTopButton.style.display = "none"; // Tugmani yashirish
    }
  });

  // Tugma bosilganda yuqoriga qaytish
  backToTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
