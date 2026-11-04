(function () {
    var base = "./assets/audio/";
    var files = {
        transition: "transition.mp3",
        english: "Eng.mpeg",
        hindi: "Hin.mpeg",
        gujrati: "Guj.mpeg",
        pop: "click.mp3",
        topic: "topic.mp3",
        swipe: "swiper.mp3",
        pranam: "pranam.mp3",
    };
    var audios = {};

    Object.keys(files).forEach(function (name) {
        var audio = new Audio(base + files[name]);
        audio.preload = "auto";
        audio.volume = 1;
        audios[name] = audio;
    });

    function play(name) {
        var audio = audios[name];
        if (!audio) {
            return;
        }
        Object.keys(audios).forEach(function (key) {
            if (audios[key] !== audio) {
                audios[key].pause();
                audios[key].currentTime = 0;
            }
        });
        audio.currentTime = 0;
        var promise = audio.play();
        if (promise !== undefined) {
            promise.catch(function () {});
        }
    }

    window.HumilitySound = { play: play };

    $(function () {
        var loadSound = document.body.getAttribute("data-load-sound");
        if (loadSound) {
            play(loadSound);
        }

        $("#en").on("click", function () { play("english"); });
        $("#hi").on("click", function () { play("hindi"); });
        $("#gu").on("click", function () { play("gujrati"); });

        $(document).on("click", "a[data-sound]", function (e) {
            var name = $(this).attr("data-sound");
            var href = $(this).attr("href");
            e.preventDefault();
            play(name);
            if (!href || href === "#") {
                return;
            }
            var audio = audios[name];
            var done = false;
            function go() {
                if (done) {
                    return;
                }
                done = true;
                window.location.href = href;
            }
            audio.addEventListener("ended", go, { once: true });
            setTimeout(go, 1500);
        });
    });
})();
