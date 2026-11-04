$(function () {
    var $stage = $(".stage");
    var $nums = $(".num");
    var $bubbles = $(".bubble");
    var hideTimer = null;

    function setActive(topic) {
        clearTimeout(hideTimer);
        $stage.attr("data-active", topic);
        $nums.removeClass("is-active").attr("aria-pressed", "false");
        if (topic) {
            $nums.filter('[data-topic="' + topic + '"]').addClass("is-active").attr("aria-pressed", "true");
        }
    }

    function scheduleHide() {
        clearTimeout(hideTimer);
        hideTimer = setTimeout(function () {
            setActive(0);
        }, 350);
    }

    function openMenu() {
        window.HumilitySound.play("transition");
        $stage.attr("data-state", "menu");
        setTimeout(function () {
            $stage.addClass("is-clear");
        }, 3000);
        $("body").addClass("is-menu");
    }

    setActive(0);

    if (window.location.hash === "#menu") {
        $stage.addClass("is-instant is-clear").attr("data-state", "menu");
        $("body").addClass("is-menu");
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                $stage.removeClass("is-instant");
            });
        });
    }

    requestAnimationFrame(function () {
        $stage.addClass("is-ready");
    });

    $(".click-btn").on("click", openMenu);

    $nums.on("mouseenter click", function () {
        setActive($(this).data("topic"));
    }).on("mouseleave", scheduleHide);

    $bubbles.on("mouseenter", function () {
        setActive($bubbles.index(this) + 1);
    }).on("mouseleave", scheduleHide);
});
