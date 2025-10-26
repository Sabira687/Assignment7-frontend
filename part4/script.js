$(document).ready(function () {
    console.log("Part 4 – Animations loaded");

    $("#animateBasic").on("click", function () {
        $("#box1").animate({
            left: "150px",
            width: "150px",
            height: "150px"
        }, 800);
    });

    $("#animateSequential").on("click", function () {
        const box = $("#box2");
        box.animate({ left: "150px" }, 600)
            .animate({ top: "100px" }, 600)
            .animate({ width: "60px", height: "60px" }, 600)
            .animate({ left: "0px", top: "0px", width: "80px", height: "80px" }, 600);
    });

    $("#animateCombined").on("click", function () {
        $("#box3").animate({
            left: "120px",
            opacity: 0.4,
            width: "140px",
            height: "140px"
        }, 900).animate({
            left: "0px",
            opacity: 1,
            width: "80px",
            height: "80px"
        }, 900);
    });
});