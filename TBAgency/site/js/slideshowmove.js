let slides = document.querySelectorAll("#slides > img");
let prev = document.getElementById("prev");
let next = document.getElementById("next");
let current = 0;

function showSlides() {
    for(let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    current++;
    if(current > slides.length) current = 1;
    slides[current - 1].style.display = "block";
    setTimeout(showSlides, 2000); // 2초마다 showSlides() 함수를 반복 실행
}

showSlides();