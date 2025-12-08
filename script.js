// Put at least 4 images here; change file names/paths if needed.
const images = [
  "img 1.jpg",
  "img 2.jpg",
  "img 3.jpg",
  "img 4.jpg",
  "img 5.jpg",
  "img 6.jpg",
  "img 7.jpg",
  "end.png"
  

];

let index = 0;
const imgEl = document.getElementById("displayImage");
const bookEl = document.getElementById("book");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

// Preload images to prevent flashes
images.forEach(src => {
  const i = new Image();
  i.src = src;
});

// Utility to change image and wait for transition end
function setImageWithFlip(newIndex){
  // if same index do nothing
  if(newIndex === index) return;

  // Start flip animation - add class that rotates and fades the current image
  bookEl.classList.add("flipping");

  // When the transition finishes on the img, swap src and remove flipping.
  // Use a one-time event listener to avoid duplicates.
  const onEnd = (e) => {
    // ensure it was the img's transform/opacity transition that ended
    if (e.target !== imgEl) return;

    // swap image source
    imgEl.src = images[newIndex];

    // force reflow so removing the class animates the incoming image back to visible
    // (This ensures a clean reverse animation)
    void imgEl.offsetWidth;

    // remove flipping to animate the image back to normal (opacity + transform)
    bookEl.classList.remove("flipping");

    // cleanup
    imgEl.removeEventListener("transitionend", onEnd);
  };

  imgEl.addEventListener("transitionend", onEnd);

  // update index after initiating the flip
  index = newIndex;
}

// Next and Prev handlers
nextBtn.addEventListener("click", () => {
  const nextIndex = (index + 1) % images.length;
  setImageWithFlip(nextIndex);
});

prevBtn.addEventListener("click", () => {
  const prevIndex = (index - 1 + images.length) % images.length;
  setImageWithFlip(prevIndex);
});

// Optional: keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextBtn.click();
  if (e.key === "ArrowLeft") prevBtn.click();
});
