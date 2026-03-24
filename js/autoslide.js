$(document).ready(function(){
    initSlider();
});

function initSlider() {
    const $mainImage = $("#slide");
    const $prevBtn = $(".prev");
    const $nextBtn = $(".next");
    const $bookRollImgs = $("#roll a");

    let currentIndex = 0;
    let autoSlideInterval;

    // 지금 화면에 켜져 있는(보이는) 진짜 <ul>이 도대체 어떤 건지 찾아내는 탐지기
    function getActiveUl() {
        const $uls = $mainImage.find("ul"); //슬라이드 영역 안에 있는 3개의 <ul> (모바일, 태블릿, PC용)을 전부 찾아서 모아둠
        let $activeUl // 나중에 찾은 '진짜 보이는 <ul>'을 담아둘 변수

    $uls.each(function(){
        if($(this).css("display") !== "none"){
            $activeUl = $(this);
            return false;
        }
    });
    return $activeUl;
    }

    // 슬라이드 이동
    function slideTo(index) {
        const $ul = getActiveUl();
        const $imgs = $ul.find("li");
        const totalSlides = $imgs.length;
        if (index < 0) index = 0; // -1이 나오면 0에서 멈춰있음
        if (index >= totalSlides) index = totalSlides - 1; // 3이 나오면 2에서 멈춰있음
        const slideWidth = $mainImage.width();

        $ul.css({
            transition : "transform 0.5s",
            transform : `translateX(-${slideWidth * index}px)` //기차를 왼쪽(마이너스 방향)으로 끌어당기는 공식
        });
        currentIndex = index; // 방금 내가 index번 사진으로 이동했지? 하고 업데이트 된 현재 위치를 머릿속(전역 변수)에 저장
        updateIndicators();
    }
    // 현재 index가 바뀌면 인디케이터도 그에 맞춰 업데이트
    function updateIndicators(){
        $bookRollImgs.each(function(i){
            $(this).toggleClass("active", i === currentIndex);
        });
    }

    // 자동 슬라이드 구현
    function startAutoSlide() {
        autoSlideInterval = setInterval(function(){
            const $ul = getActiveUl();
            const totalSlides = $ul.find("li").length;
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
        $prevBtn.on("click", function(e){ // e: 이벤트 정보가 담긴 가방. 마우스를 언제 눌렀는지, 화면 어디를 눌렀는지 등의 정보
            e.preventDefault();
            stopAutoSlide();
            slideTo(currentIndex - 1); // slideTo() 실행하면 마지막에 currentIndex도 업데이트됨
            startAutoSlide(); // 처음부터 startAutoSlide()를 실행해도 currentIndex가 업데이트 돼있어서 문제 없음
        });

        $nextBtn.on("click", function(e){
            e.preventDefault();
            stopAutoSlide();
            slideTo(currentIndex + 1);
            startAutoSlide();
        });

    $bookRollImgs.each(function(index){
        $(this).on("click", function(e){
            e.preventDefault();
            stopAutoSlide();
            slideTo(index);
            startAutoSlide();
        });
    });

    $(window).on("resize", function(){
        slideTo(currentIndex);
    });
    }

    // 초기 실행
    slideTo(0);
    startAutoSlide();
    setEventListener();
}