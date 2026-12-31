export const projectsInfo = [
  {
    id: "warm-table",
    category: "web",
    title: "The Warm Table — Café Website",
    shortTitle: "The Warm Table",
    description:
      "I built this website for a fictional café to practice creating a clean, welcoming online experience for a small business. It includes a menu, information about the café, opening hours, and a section where visitors can find out how to visit. I also worked on making the layout look good on mobile screens.",
    mediaType: "image",
    mediaSrc: "/thewarmtale.png", // double check spelling if the file is thewarmtable.png
    mediaAlt: "The Warm Table café website",
    tags: ["HTML", "Tailwind CSS", "JavaScript", "Vite"],
    links: [
      {
        label: "View Website",
        href: "https://thewarmtable.netlify.app/",
        external: true,
      },
      {
        label: "Source Code",
        href: "https://github.com/Skiller969/The-Warm-table-",
        external: true,
      },
    ],
  },
  {
    id: "grovio",
    category: "web",
    title: "Grovio — Grocery Shopping Website",
    shortTitle: "Grovio",
    description:
      "I built Grovio to explore how an online grocery store works. The project includes product listings and a shopping cart, and I also worked on user authentication using Supabase. It helped me understand how a website's frontend can connect with a database.",
    mediaType: "image",
    mediaSrc: "/grovio.png",
    mediaAlt: "Grovio grocery shopping website",
    tags: ["Next.js", "JavaScript", "Supabase"],
    links: [
      {
        label: "View Source Code",
        href: "https://github.com/Skiller969/grovio-rebuilt",
        external: true,
      },
    ],
  },
  {
    id: "digital-clock",
    category: "web",
    title: "Digital Clock — Web Project",
    shortTitle: "Digital Clock",
    description:
      "This was one of my early web development projects. I built a digital clock to practise JavaScript and learn how to update a webpage dynamically. It was a simple project, but it helped me get more comfortable working with HTML, CSS, and JavaScript.",
    mediaType: "image",
    mediaSrc: "/theclock.png",
    mediaAlt: "Digital clock website",
    tags: ["HTML", "CSS", "JavaScript"],
    links: [
      {
        label: "View Website",
        href: "https://skiller969.github.io/clock/",
        external: true,
      },
      {
        label: "GitHub Profile",
        href: "https://github.com/Skiller969",
        external: true,
      },
    ],
  },
  {
    id: "tiger-gentleman",
    category: "video",
    title: "Tiger Gentleman — Podcast Edit",
    shortTitle: "Tiger Gentleman — Podcast Edit",
    description:
      "I transformed a 21-second raw podcast clip into a high-retention vertical story. It features custom layered visual scenes, keyframed mask reveals, synced Hinglish captions, and a seamless loop cut engineered for Reels and Shorts.",
    mediaType: "video",
    mediaSrc: "/sample1.2_compresed (1).mp4",
    mediaAlt: "Tiger Gentleman podcast edit",
    tags: [
      "CapCut Desktop",
      "Keyframes & Masks",
      "Hinglish Captions",
      "Loop Cut",
    ],
    links: [
      {
        label: "Watch on Instagram",
        href: "https://instagram.com/sarthak.buildz",
        external: true,
      },
      { label: "Request an Edit", href: "/src/contact.html", external: false },
    ],
  },
];

const webContainer = document.getElementById("web-projects");
const videoContainer = document.getElementById("video-projects");
const tabWeb = document.getElementById("tab-web");
const tabVideo = document.getElementById("tab-video");

const renderWebCard = (project) => `
  <div class="rounded-2xl border border-[#6C7A91]/25 bg-[#232934] p-5 flex flex-col justify-between gap-4">
    <div>
      <div class="w-full aspect-video rounded-xl bg-[#151920] overflow-hidden mb-4">
        <img
          src="${project.mediaSrc}"
          alt="${project.mediaAlt}"
          class="w-full h-full object-cover"
        />
      </div>
      <h3 class="text-lg font-semibold text-[#B6E36A] mb-2">${project.title}</h3>
      <p class="text-sm text-gray-400 leading-relaxed mb-4">${project.description}</p>
      <div class="flex flex-wrap gap-2 mb-5">
        ${project.tags
          .map(
            (tag) =>
              `<span class="px-3 py-1 text-xs rounded-full border border-[#6C7A91]/40 text-gray-300">${tag}</span>`,
          )
          .join("")}
      </div>
    </div>
    <div class="flex flex-wrap gap-3">
      ${project.links
        .map(
          (link) => `
          <a
            href="${link.href}"
            ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ""}
            class="px-4 py-2 text-xs font-medium rounded-full border text-gray-200 border-[#B6E36A] hover:bg-[#B6E36A] hover:text-[#111318] transition-colors"
          >${link.label}</a>`,
        )
        .join("")}
    </div>
  </div>
`;

const renderVideoCard = (project) => `
  <div class="rounded-2xl border border-[#6C7A91]/25 bg-[#232934] p-5 flex flex-col justify-between gap-4">
    <div>
      <div class="w-full h-[420px] rounded-xl bg-[#151920] flex items-center justify-center overflow-hidden mb-4">
        <video
          src="${project.mediaSrc}"
          class="h-full aspect-[9/16] object-cover rounded-lg"
          preload="metadata"
          controls
          playsinline
        ></video>
      </div>
      <h3 class="text-lg font-semibold text-[#B6E36A] text-center mb-2">${project.title}</h3>
      <p class="text-sm text-gray-400 text-center leading-relaxed mb-4">${project.description}</p>
      <div class="flex flex-wrap justify-center gap-2 mb-5">
        ${project.tags
          .map(
            (tag) =>
              `<span class="px-3 py-1 text-xs rounded-full border border-[#6C7A91]/40 text-gray-300">${tag}</span>`,
          )
          .join("")}
      </div>
    </div>
    <div class="flex justify-center flex-wrap gap-3">
      ${project.links
        .map(
          (link) => `
          <a
            href="${link.href}"
            ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ""}
            class="px-4 py-2 text-xs font-medium rounded-full border text-gray-200 border-[#B6E36A] hover:bg-[#B6E36A] hover:text-[#111318] transition-colors"
          >${link.label}</a>`,
        )
        .join("")}
    </div>
  </div>
`;

// Render cards
webContainer.innerHTML = projectsInfo
  .filter((p) => p.category === "web")
  .map(renderWebCard)
  .join("");

videoContainer.innerHTML = projectsInfo
  .filter((p) => p.category === "video")
  .map(renderVideoCard)
  .join("");

// Tab switching
const activeClasses = ["bg-[#B6E36A]", "text-[#111318]"];
const inactiveClasses = ["text-gray-300", "hover:text-white"];

const switchTab = (tab) => {
  if (tab === "video") {
    videoContainer.classList.remove("hidden");
    webContainer.classList.add("hidden");
    tabVideo.classList.add(...activeClasses);
    tabVideo.classList.remove(...inactiveClasses);
    tabWeb.classList.remove(...activeClasses);
    tabWeb.classList.add(...inactiveClasses);
  } else {
    webContainer.classList.remove("hidden");
    videoContainer.classList.add("hidden");
    tabWeb.classList.add(...activeClasses);
    tabWeb.classList.remove(...inactiveClasses);
    tabVideo.classList.remove(...activeClasses);
    tabVideo.classList.add(...inactiveClasses);
  }
};

tabVideo.addEventListener("click", () => switchTab("video"));
tabWeb.addEventListener("click", () => switchTab("web"));