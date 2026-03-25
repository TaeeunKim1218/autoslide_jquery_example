document.addEventListener("DOMContentLoaded", initSlider);

function initSlider() {
    const mainImage = document.querySelector("#slide");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");
    const bookRollImgs = document.querySelectorAll("#roll a");

    let currentIndex = 0;
    let autoSlideInterval;

    // 지금 화면에 켜져 있는(보이는) 진짜 <ul>이 도대체 어떤 건지 찾아내는 탐지기
    function getActiveUl() {
        const uls = mainImage.querySelectorAll("ul"); //슬라이드 영역 안에 있는 3개의 <ul> (모바일, 태블릿, PC용)을 전부 찾아서 모아둠
        for (let activeUl of uls) {// 나중에 찾은 '진짜 보이는 <ul>'을 담아둘 변수
            if (window.getComputedStyle(activeUl).display !== "none"){
            return activeUl;
            }
        }
    }    


    // 슬라이드 이동
    function slideTo(index) {
        const ul = getActiveUl();
        const imgs = ul.querySelectorAll("li");
        const totalSlides = imgs.length;
        if (index < 0) index = 0; // -1이 나오면 0에서 멈춰있음
        if (index >= totalSlides) index = totalSlides - 1; // 3이 나오면 2에서 멈춰있음
        const slideWidth = mainImage.clientWidth;

        ul.style.transition = "transform 0.5s"
        ul.style.transform = `translateX(-${slideWidth * index}px)`
        currentIndex = index; // 방금 내가 index번 사진으로 이동했지? 하고 업데이트 된 현재 위치를 머릿속(전역 변수)에 저장
        updateIndicators();
    }
    // 현재 index가 바뀌면 인디케이터도 그에 맞춰 업데이트
    function updateIndicators(){
        bookRollImgs.forEach((el,i) => {
            el.classList.toggle("active", i === currentIndex);
        });
    }

    // classList.toggle("active", 조건)
    // -> 조건이 true면 클래스 추가, false면 제거
    // jQuery의 toggleClass("클래스명", 조건)도 동일하게 동작


    // 자동 슬라이드 구현
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            const ul = getActiveUl();
            const totalSlides = ul.querySelectorAll("li").length;
            let nextIndex = currentIndex + 1;
            if (nextIndex >= totalSlides) nextIndex = 0;
            slideTo(nextIndex);
        },3000);
    }

    function stopAutoSlide(){
        clearInterval(autoSlideInterval);
    }

    // 화살표, 인디케이터 클릭 이벤트 시 넘어가는 동작 구현
    function setEventListener() {
        prevBtn.addEventListener("click", function(e){ // e: 이벤트 정보가 담긴 가방. 마우스를 언제 눌렀는지, 화면 어디를 눌렀는지 등의 정보
            e.preventDefault();
            stopAutoSlide();
            slideTo(currentIndex - 1); // slideTo() 실행하면 마지막에 currentIndex도 업데이트됨
            startAutoSlide(); // 처음부터 startAutoSlide()를 실행해도 currentIndex가 업데이트 돼있어서 문제 없음
        });

        nextBtn.addEventListener("click", function(e){
            e.preventDefault();
            stopAutoSlide();
            slideTo(currentIndex + 1);
            startAutoSlide();
        });

        bookRollImgs.forEach((el, index) => {
            el.addEventListener("click", (e) => {
                e.preventDefault();
                stopAutoSlide();
                slideTo(index);
                startAutoSlide();
            });
        });
    

        window.addEventListener("resize", () => {
            slideTo(currentIndex);
        });
    }

    // 초기 실행
    slideTo(0);
    startAutoSlide();
    setEventListener();
}