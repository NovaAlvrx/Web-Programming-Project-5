// Background color changer
function changeBackground(color) {
  const colors = ['red', 'yellow', 'green', 'black'];
  if (color === 'random') {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
  } else {
    document.body.style.backgroundColor = color;
  }
}

// Image and title viewer
const images = [
  { src: 'image1.jpg', title: 'First Image' },
  { src: 'image2.jpg', title: 'Second Image' },
  { src: 'image3.jpg', title: 'Third Image' },
  { src: 'image4.jpg', title: 'Fourth Image' },
  { src: 'image5.jpg', title: 'Fifth Image' }
];

let currentIndex = 0;

function showNextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
}

function updateImage() {
  const imageElement = document.getElementById('displayedImage');
  const titleElement = document.getElementById('imageTitle');
  imageElement.src = images[currentIndex].src;
  titleElement.textContent = images[currentIndex].title;
}

// Initialize the first image
window.onload = updateImage;