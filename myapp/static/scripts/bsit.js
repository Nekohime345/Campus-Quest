
const modal = document.getElementById('imageModal');


const modalImg = document.getElementById('modalImage');


const closeModal = document.getElementById('closeModal');


const facultyPhotos = document.querySelectorAll('.clickable-photo');


facultyPhotos.forEach((photo) => {
    photo.addEventListener('click', () => {
        
        modal.style.display = 'block';

        modalImg.src = photo.src;
    });
});

closeModal.onclick = function() {
    modal.style.display = 'none';
}


window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

const slides = document.querySelectorAll('.slide');
let currentIndex = 0;

function showNextSlide() {
    slides[currentIndex].classList.remove('active'); 
    currentIndex++;
    
    if (currentIndex >= slides.length) {
        currentIndex = 0; 
    }
    
    slides[currentIndex].classList.add('active');
}


setInterval(showNextSlide, 3000);



let slideIndex = 0; 

        function showSlides() {
            const slides = document.querySelectorAll('.slide');
            slides.forEach((slide, index) => {
                slide.style.display = (index === slideIndex) ? 'block' : 'none';
            });
        }

        function changeSlide(n) {
            const slides = document.querySelectorAll('.slide');
            slideIndex = (slideIndex + n + slides.length) % slides.length;
            showSlides();
        }

        
        showSlides();