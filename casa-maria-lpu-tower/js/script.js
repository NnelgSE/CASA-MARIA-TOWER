const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

const inquiryForm = document.querySelector("#inquiry-form");
const feedback = document.querySelector("#form-feedback");

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const visitorName = document.querySelector("#full-name").value.trim();
  feedback.textContent = `Thank you${visitorName ? `, ${visitorName}` : ""}! This is a demo form, so your inquiry was not sent.`;
  inquiryForm.reset();
});

// Lightbox functionality for gallery grid Property Gallery section //

/* =========================================
   CASA MARIA - PROPERTY GALLERY LIGHTBOX
========================================= */

const propertyGallery = document.querySelector(".gallery-grid");

if (propertyGallery) {
  // 1. Create the lightbox once
  const lightbox = document.createElement("dialog");

  lightbox.classList.add("lightbox");

  // 2. Create the close button
  const closeButton = document.createElement("button");

  closeButton.classList.add("lightbox-close");
  closeButton.type = "button";
  closeButton.textContent = "×";
  closeButton.setAttribute("aria-label", "Close image");

  // Previod Button Images //
  // Create the previous image button
  const previousButton = document.createElement("button");

  previousButton.classList.add("lightbox-prev");
  previousButton.type = "button";
  previousButton.textContent = "❮";
  previousButton.setAttribute("aria-label", "Previous image");

  // Create the next image button
  const nextButton = document.createElement("button");

  nextButton.classList.add("lightbox-next");
  nextButton.type = "button";
  nextButton.textContent = "❯";
  nextButton.setAttribute("aria-label", "Next image");

  // 3. Create the enlarged image
  const lightboxImage = document.createElement("img");

  lightboxImage.classList.add("lightbox-image");

  // 4. Create image caption
  const imageCaption = document.createElement("p");

  imageCaption.classList.add("lightbox-caption");

  // 5. Assemble the modal
  lightbox.append(
    closeButton,
    previousButton,
    lightboxImage,
    nextImageButton,
    imageCaption,
  );

  // Add the modal to the document
  document.body.append(lightbox);

  // Track the previously selected image
  let lastFocusedImage = null;

  // gallery images stores in Array //

  const galleryImages = Array.from(propertyGallery.querySelectorAll("img"));

  // Track the cuurently Display images //
  let currentImageIndex = 0;

  // 6. Reusable function to open the lightbox
  function openLightbox(image) {
    lastFocusedImage = image;

    lightboxImage.src = image.currentSrc || image.src;

    lightboxImage.alt = image.alt;

    imageCaption.textContent = image.alt;

    lightbox.showModal();

    closeButton.focus();
  }

  // 7. Event delegation - mouse interaction
  propertyGallery.addEventListener("click", function (event) {
    const selectedImage = event.target.closest("img");

    if (!selectedImage || !propertyGallery.contains(selectedImage)) {
      return;
    }

    openLightbox(selectedImage);
  });

  // 8. Keyboard accessibility for gallery images
  propertyGallery.querySelectorAll("img").forEach((image) => {
    image.tabIndex = 0;

    image.setAttribute("role", "button");

    image.setAttribute("aria-label", `View image: ${image.alt}`);
  });

  propertyGallery.addEventListener("keydown", function (event) {
    const selectedImage = event.target.closest("img");

    if (!selectedImage || !propertyGallery.contains(selectedImage)) {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();

      openLightbox(selectedImage);
    }
  });

  // 9. Close using the button
  closeButton.addEventListener("click", function () {
    lightbox.close();
  });

  // 10. Close when clicking the backdrop
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  // 11. Restore keyboard focus after closing
  lightbox.addEventListener("close", function () {
    if (lastFocusedImage) {
      lastFocusedImage.focus();
    }
  });
}
