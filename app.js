

const galleryImages = Array.from(document.querySelectorAll('.gallImage'));

let currentPosition = 0;

const popupGallery = document.querySelector('.popupGallery');
const popupImage = popupGallery.querySelector('img');

const openGallery = (event, index) => {

    currentPosition = index
    
    // ei 3 ta line important and ekdom easy
    const image = event.currentTarget.src;
    popupImage.src = image;

    popupGallery.classList.add('active');
};
galleryImages.map((gallImg, index) => {
    gallImg.addEventListener('click', ()=> openGallery(event, index))
});


const cancelBtn = document.querySelector('.cancelBtn');
cancelBtn.addEventListener('click', () =>{
    popupGallery.classList.remove('active');
});


const nextBtn = document.querySelector('.nextBtn');
const prevBtn = document.querySelector('.prevBtn');
const galleryNext = () => {
    
    if (currentPosition == (galleryImages.length - 1)) {
        currentPosition = 0
    } else {
        currentPosition += 1
    }
    popupImage.src = galleryImages[currentPosition].src;
}
nextBtn.addEventListener('click', galleryNext) 

const galleryPrev = () => {
    if (currentPosition == 0) {
        currentPosition = galleryImages.length - 1
    } else {
        currentPosition -= 1
    }
    popupImage.src = galleryImages[currentPosition].src;
}
prevBtn.addEventListener('click', galleryPrev)