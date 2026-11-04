$(function () {
    var $pranam = $(".pranam-link");
    var $next = $(".btn-next");

    var textSwiper = new Swiper(".text-swiper", {
        direction: "vertical",
        slidesPerView: 1,
        speed: 600,
        allowTouchMove: false,
    });

    function updatePranam(swiper) {
        if (!$pranam.length) {
            return;
        }
        $pranam.toggleClass("is-visible", swiper.isEnd);
        $next.css("visibility", swiper.isEnd ? "hidden" : "visible");
    }

    var pictureSwiper = new Swiper(".picture-swiper", {
        direction: "horizontal",
        slidesPerView: 1,
        speed: 600,
        grabCursor: true,
        resistance: true,
        resistanceRatio: 0.85,
        keyboard: {
            enabled: true,
            onlyInViewport: true,
        },
        navigation: {
            nextEl: ".btn-next",
            prevEl: ".btn-prev",
        },
        on: {
            slideChange: function (swiper) {
                textSwiper.slideTo(swiper.activeIndex);
                window.HumilitySound.play("swipe");
                updatePranam(swiper);
            },
        },
    });

    updatePranam(pictureSwiper);
});
