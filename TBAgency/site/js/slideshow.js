// 슬라이드 쇼에 사용할 이미지들을 모두 가져와 slides 변수에 저장합니다.
// querySelectorAll을 사용해야 모든 이미지를 선택할 수 있습니다.
let slides = document.querySelectorAll("#slides > img");

// 이전, 다음 버튼 요소를 가져와 각각 prev, next 변수에 저장합니다.
let prev = document.getElementById("prev");
let next = document.getElementById("next");

// 현재 보여지고 있는 슬라이드의 인덱스 번호를 저장할 변수를 선언하고 0으로 초기화합니다.
let current = 0;

// 페이지가 처음 로드될 때 첫 번째 슬라이드를 보여주기 위해 showSlides 함수를 호출합니다.
showSlides(current);

// 이전(prev) 버튼을 클릭했을 때 prevSlide 함수가 실행되도록 이벤트를 설정합니다.
// 함수 이름만 지정해야 클릭 시 실행됩니다. ()를 붙이면 즉시 실행되므로 주의해야 합니다.
prev.onclick = prevSlide;

// 다음(next) 버튼을 클릭했을 때 nextSlide 함수가 실행되도록 이벤트를 설정합니다.
next.onclick = nextSlide;

// n번째 슬라이드를 보여주는 역할을 하는 함수입니다.
function showSlides(n) {
    // 모든 슬라이드 이미지를 일단 화면에서 보이지 않도록 숨깁니다.
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    // 전달받은 n번째 슬라이드 이미지만 화면에 보이도록 설정합니다.
    slides[n].style.display = "block";
}

// 이전 슬라이드를 보여주는 함수입니다.
function prevSlide() {
    // 현재 슬라이드가 첫 번째 슬라이드(0번)가 아니라면, 현재 위치에서 1을 뺍니다.
    if (current > 0) {
        current -= 1;
    } else {
        // 현재 슬라이드가 첫 번째라면, 마지막 슬라이드로 이동합니다.
        current = slides.length - 1;
    }
    // 변경된 위치의 슬라이드를 화면에 보여줍니다.
    showSlides(current);
}

// 다음 슬라이드를 보여주는 함수입니다.
function nextSlide() {
    // 현재 슬라이드가 마지막 슬라이드가 아니라면, 현재 위치에서 1을 더합니다.
    if (current < slides.length - 1) {
        current += 1;
    } else {
        // 현재 슬라이드가 마지막이라면, 다시 첫 번째 슬라이드(0번)로 이동합니다.
        current = 0;
    }
    // 변경된 위치의 슬라이드를 화면에 보여줍니다.
    showSlides(current);
}