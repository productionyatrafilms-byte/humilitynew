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

    // only the video on screen plays: the active one preloads (auto), the others stay paused (none)
    var videos = document.querySelectorAll(".picture-swiper video");

    function playActiveVideo(index) {
        videos.forEach(function (video, n) {
            if (n === index) {
                video.preload = "auto";
                var playing = video.play();
                if (playing && playing.catch) {
                    playing.catch(function () {});
                }
            } else {
                video.pause();
                video.preload = "none";
            }
        });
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
                playActiveVideo(swiper.activeIndex);
            },
        },
    });

    updatePranam(pictureSwiper);
    playActiveVideo(0);

    // only pages that load watch.js have the button
    if (window.bindWatchVideo) {
        bindWatchVideo(pictureSwiper);
    }
});
