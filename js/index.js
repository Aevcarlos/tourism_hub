//====================
//Menu bar
//====================

const menuToggle = document.getElementById("menuToggle");
const navLink = document.getElementById("navLink");

if (menuToggle && navLink){

    menuToggle.addEventListener("click", function(){
        navLink.classList.toggle("show");
        if(navLinks.classList.contains("show")){
            menuToggle.innerHTML = '<i class="fas fa-times"><i>';
        }else{
            menuToggle.innerHTML = '<i class="fas fa-bars"><i>';
        }
    });
}

//=================
//SCROLL TO TOP BUTTON
//=================

const scrollTopBtn = document.getElementById("scrollTopBtn");
if(scrollTopBtn){
    window.addEventListener("scroll", function(){
        if(window.scrollY > 200){
            scrollTopBtn.classList.add("show");
        }else{
            scrollTopBtn.classList.remove("show");
        }
    });

    scrollTopBtn.addEventListener("click", function(){
        window.scrollTo({
            top:0,
            behavior:"smooth",
        })
    })
}

//===================
//SLIDESHOW
//===================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

let currentSlide = 0;

function showSlide(index){
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");
    currentSlide = index;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}
function next(){
    let index = currentSlide +1;
    if(index >= slides.length){
        index = 0;
    }
    showSlide(index);
}
function prev(){
    let index = currentSlide - 1;
    if(index < 0){
        index = slides.length - 1;
    }
    showSlide(index);
}

nextSlide.addEventListener("click", next);
prevSlide.addEventListener("click", prev);

setInterval(next, 3000);