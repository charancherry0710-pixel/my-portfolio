const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
const navigationLinks = document.querySelectorAll(".nav-link, .nav-contact");

function closeNavigation() {
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeNavigation();
    navigationLinks.forEach((item) => item.classList.remove("is-active"));
    if (link.classList.contains("nav-link")) link.classList.add("is-active");
  });
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (activeLink) {
          document.querySelectorAll(".nav-link").forEach((link) => link.classList.remove("is-active"));
          activeLink.classList.add("is-active");
        }
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}

const photoInput = document.querySelector("#photo-input");
const portraitArea = document.querySelector("#portrait-area");
const photoStatus = document.querySelector("#photo-status");
const portraitPlaceholder = document.querySelector("#portrait-placeholder");
const portraitFrame = document.querySelector(".portrait-frame");
let currentPhotoUrl = null;
let projectPhotoLoaded = false;
let activePortraitPhoto = null;
let lastPortraitContainerWidth = 0;

function fitPortraitFrame(image) {
  const frameStyle = getComputedStyle(portraitFrame);
  const photoStyle = getComputedStyle(portraitArea);
  const horizontalInsets = ["Left", "Right"].reduce((total, side) => (
    total
    + parseFloat(frameStyle[`border${side}Width`])
    + parseFloat(frameStyle[`padding${side}`])
    + parseFloat(photoStyle[`border${side}Width`])
    + parseFloat(photoStyle[`padding${side}`])
  ), 0);
  const verticalInsets = ["Top", "Bottom"].reduce((total, side) => (
    total
    + parseFloat(frameStyle[`border${side}Width`])
    + parseFloat(frameStyle[`padding${side}`])
    + parseFloat(photoStyle[`border${side}Width`])
    + parseFloat(photoStyle[`padding${side}`])
  ), 0);
  const containerWidth = portraitFrame.parentElement.clientWidth;
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const widthAtMaxHeight = (300 - verticalInsets) * imageRatio + horizontalInsets;
  const frameWidth = Math.min(190, containerWidth, widthAtMaxHeight);
  const photoWidth = frameWidth - horizontalInsets;
  const frameHeight = photoWidth * image.naturalHeight / image.naturalWidth + verticalInsets;

  activePortraitPhoto = image;
  lastPortraitContainerWidth = containerWidth;
  portraitFrame.style.width = `${frameWidth}px`;
  portraitFrame.style.aspectRatio = `${frameWidth} / ${frameHeight}`;
}

function updatePortraitFrameForWidth() {
  if (activePortraitPhoto && portraitFrame.parentElement.clientWidth !== lastPortraitContainerWidth) {
    fitPortraitFrame(activePortraitPhoto);
  }
}

if ("ResizeObserver" in window) {
  const portraitFrameObserver = new ResizeObserver(updatePortraitFrameForWidth);
  portraitFrameObserver.observe(portraitFrame.parentElement);
} else {
  window.addEventListener("resize", updatePortraitFrameForWidth);
}

const projectPhoto = new Image();
projectPhoto.className = "portrait-photo";
projectPhoto.alt = "Vanka Devi Charan";
projectPhoto.addEventListener("load", () => {
  projectPhotoLoaded = true;
  if (!currentPhotoUrl) showProjectPhoto();
});
projectPhoto.addEventListener("error", () => {
  if (!currentPhotoUrl) photoStatus.textContent = "ADD profile.jpg TO PROJECT FOLDER";
});
projectPhoto.src = "profile.jpg";

function showProjectPhoto() {
  if (projectPhotoLoaded) {
    fitPortraitFrame(projectPhoto);
    portraitArea.replaceChildren(projectPhoto);
    photoStatus.textContent = "PROFILE PHOTO · profile.jpg";
    return;
  }

  activePortraitPhoto = null;
  lastPortraitContainerWidth = 0;
  portraitFrame.style.removeProperty("width");
  portraitFrame.style.removeProperty("aspect-ratio");
  portraitArea.replaceChildren(portraitPlaceholder.cloneNode(true));
  photoStatus.innerHTML = '<span class="hint-dot"></span> ADD profile.jpg TO PROJECT FOLDER';
}

photoInput.addEventListener("change", () => {
  const photo = photoInput.files && photoInput.files[0];
  if (!photo) return;

  if (!photo.type.startsWith("image/")) {
    photoStatus.textContent = "Please choose an image file.";
    photoInput.value = "";
    return;
  }

  if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
  currentPhotoUrl = URL.createObjectURL(photo);

  const preview = document.createElement("img");
  preview.className = "portrait-photo";
  preview.alt = "Vanka Devi Charan";
  preview.addEventListener("load", () => {
    if (preview.src === currentPhotoUrl) fitPortraitFrame(preview);
  });
  preview.src = currentPhotoUrl;
  portraitArea.replaceChildren(preview);
  photoStatus.textContent = "PHOTO PREVIEW · ADD IT TO YOUR PROJECT TO KEEP IT";

  if (!portraitFrame.querySelector(".photo-remove")) {
    const resetButton = document.createElement("button");
    resetButton.className = "photo-remove";
    resetButton.type = "button";
    resetButton.setAttribute("aria-label", "Remove photo preview");
    resetButton.title = "Remove photo preview";
    resetButton.textContent = "×";
    resetButton.addEventListener("click", () => {
      URL.revokeObjectURL(currentPhotoUrl);
      currentPhotoUrl = null;
      photoInput.value = "";
      showProjectPhoto();
      resetButton.remove();
    });
    portraitFrame.appendChild(resetButton);
  }
});
