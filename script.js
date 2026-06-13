const images = [
    "img/461_0_900.webp",
    "img/R (1).jpg",
    "img/R.jpg",
    "img/Kyev-1024x682.jpg"
];

let current = 0;
let touchStartX = 0;
let touchEndX = 0;
let isAnimating = false; 

const slide = document.getElementById("slide");

// Головна функція зміни слайду
function changeSlide(direction) {
    if (isAnimating) return; 
    isAnimating = true;

    const exitMove = direction === "next" ? "-30px" : "30px";

    const enterMove = direction === "next" ? "30px" : "-30px";

   
    slide.style.transition = "transform 0.3s ease, opacity 0.3s ease";
    slide.style.transform = `translateX(${exitMove})`;
    slide.style.opacity = "0";

    setTimeout(() => {

        if (direction === "next") {
            current = (current + 1) % images.length;
        } else {
            current = (current - 1 + images.length) % images.length;
        }

      
        slide.src = images[current];

       
        slide.style.transition = "none";
        slide.style.transform = `translateX(${enterMove})`;

       
        requestAnimationFrame(() => {
            setTimeout(() => {
             
                slide.style.transition = "transform 0.3s ease, opacity 0.3s ease";
                slide.style.transform = "translateX(0)";
                slide.style.opacity = "1";
                
              
                setTimeout(() => { isAnimating = false; }, 300);
            }, 20);
        });

    }, 300); 
}


function nextSlide() { changeSlide("next"); }
function prevSlide() { changeSlide("prev"); }


slide.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
}, { passive: true });

slide.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    
    if (diff > 50) {      
        nextSlide();
    } 
    
    else if (diff < -50){
        prevSlide();
    }
}, { passive: true });
let mouseStartX = 0;

slide.addEventListener("mousedown", (e) => {
    mouseStartX = e.clientX;
});

slide.addEventListener("mouseup", (e) => {
    const diff = mouseStartX - e.clientX;

    if (diff > 50) {
        nextSlide();
    } else if (diff < -50) {
        prevSlide();
    }
})
slide.addEventListener("dragstart", (e) => e.preventDefault());
