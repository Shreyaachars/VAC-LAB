const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const caption = document.getElementById("caption");
const thumbnailsContainer = document.getElementById("thumbnails");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const closeBtn = document.querySelector(".close");
const downloadBtn = document.getElementById("download");
const slideshowBtn = document.getElementById("slideshow");

let currentIndex = 0;
let interval = null;

images.forEach((img, index) => {
  const thumb = img.cloneNode();
  thumb.addEventListener("click", () => openLightbox(index));
  thumbnailsContainer.appendChild(thumb);

  img.addEventListener("click", () => openLightbox(index));
});

function openLightbox(index) {
  currentIndex = index;
  updateImage();
  lightbox.style.display = "flex";
}

function updateImage() {
  lightboxImg.src = images[currentIndex].src;
  caption.textContent = images[currentIndex].alt;

  document.querySelectorAll(".thumbnails img").forEach((thumb, i) => {
    thumb.classList.toggle("active", i === currentIndex);
  });
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
}

nextBtn.onclick = nextImage;
prevBtn.onclick = prevImage;

closeBtn.onclick = () => {
  lightbox.style.display = "none";
  stopSlideshow();
};

downloadBtn.onclick = () => {
  const link = document.createElement("a");
  link.href = lightboxImg.src;
  link.download = "image.jpg";
  link.click();
};

slideshowBtn.onclick = () => {
  if (interval) {
    stopSlideshow();
    slideshowBtn.textContent = "Start Slideshow";
  } else {
    interval = setInterval(nextImage, 3000);
    slideshowBtn.textContent = "Stop Slideshow";
  }
};

function stopSlideshow() {
  clearInterval(interval);
  interval = null;
}

document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
    if (e.key === "Escape") closeBtn.click();
  }
});

/* Swipe Support */
let startX = 0;
lightbox.addEventListener("touchstart", e => startX = e.touches[0].clientX);
lightbox.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) nextImage();
  if (endX - startX > 50) prevImage();
});
