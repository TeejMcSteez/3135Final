const imgs = [
    "images/img1.JPEG",
    "images/img2.JPEG",
    "images/img3.JPEG",
    "images/img4.JPEG",
    "images/img5.JPEG",
    "images/img6.JPEG",
    "images/img7.JPEG",
];

const display = document.getElementById("portfolio-section");
let isClicked = false;
/**
 * Replaces portfolio-section content with each image
 */
function populateImages() {
    display.innerHTML = '';
    imgs.forEach((img, index) => {
    display.innerHTML += `
        <a onclick="fullscreenImage(${index})">
            <img id="portfolio-image" src="${img}" alt="image_${index}" height="500px" width="500px">
        </a>
    ` ;
    });
}
/**
 * Fullscreens the image clicked
 * @param {Number} index 
 */
function fullscreenImage(index) {
    isClicked = true;
    const displayHTML = `
        <div class="fullscreen-image">
            <img id="portfolio-image" src="${imgs[index]}" alt="image_${index}" height="1200px" width1200500px">
            <button onclick="populateImages()">Exit</button>
        </div>
    `;
    display.innerHTML = displayHTML;
}

populateImages();