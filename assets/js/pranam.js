$(function () {
    window.HumilitySound.play("pranam");

    // the card fades in first; start the video (looping, like the friend Pranam page) once it is on screen
    var video = document.querySelector(".pranam-video-box video");
    var started = false;

    function startVideo() {
        if (started || !video) {
            return;
        }
        started = true;
        video.currentTime = 0;
        var playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch(function () {});
        }
    }

    $(".pranam-card").on("animationend", startVideo);
    setTimeout(startVideo, 1800);
});
