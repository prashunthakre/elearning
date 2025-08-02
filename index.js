let currentIndex = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const slider = document.getElementById('slider');

function changeSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    slider.style.transform = `translateX(-${currentIndex * 100}vw)`;
}

setInterval(changeSlide, 3000); // हर 3 सेकंड में स्लाइड चेंज होगी

function exploreCourses() {
    alert("Redirecting to Courses Page");
}

function login() {
    window.location.href = "loginpage.html";
}

