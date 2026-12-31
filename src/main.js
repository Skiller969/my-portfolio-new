import "./style.css";

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
    });
  });
}

const editServiceTab = document.getElementById("editServiceTab");
const webServiceTab = document.getElementById("webServiceTab");
const editServiceContainer = document.getElementById("video-services");
const webServiceContainer = document.getElementById("webServiceContainer");

// Tab switching
const activeClasses = ["bg-[#B6E36A]", "text-[#111318]"];
const inactiveClasses = ["text-gray-300", "hover:text-white"];

const switchTab = (tab) => {
  if (tab === "video") {
    editServiceContainer.classList.remove("hidden");
    webServiceContainer.classList.add("hidden");
    editServiceTab.classList.add(...activeClasses);
    editServiceTab.classList.remove(...inactiveClasses);
    webServiceTab.classList.remove(...activeClasses);
    webServiceTab.classList.add(...inactiveClasses);
  } else {
    webServiceContainer.classList.remove("hidden");
    editServiceContainer.classList.add("hidden");
    webServiceTab.classList.add(...activeClasses);
    webServiceTab.classList.remove(...inactiveClasses);
    editServiceTab.classList.remove(...activeClasses);
    editServiceTab.classList.add(...inactiveClasses);
  }
};

editServiceTab.addEventListener("click", () => switchTab("video"));
webServiceTab.addEventListener("click", () => switchTab("web"));
