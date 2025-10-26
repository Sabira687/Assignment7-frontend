$(document).ready(function () {
    console.log("Part 2 – jQuery Effects loaded");

    $("#hideBtn").on("click", function () {
        $("#textBlock").hide();
    });

    $("#showBtn").on("click", function () {
        $("#textBlock").show();
    });

    $("#toggleBtn").on("click", function () {
        $("#textBlock").toggle();
    });

    $("#fadeOutBtn").on("click", function () {
        $("#fadeImg").fadeOut(500);
    });

    $("#fadeInBtn").on("click", function () {
        $("#fadeImg").fadeIn(500);
    });

    $("#fadeToggleBtn").on("click", function () {
        $("#fadeImg").fadeToggle(500);
    });

    $("#slideUpBtn").on("click", function () {
        $("#panel").slideUp(400);
    });

    $("#slideDownBtn").on("click", function () {
        $("#panel").slideDown(400);
    });

    $("#slideToggleBtn").on("click", function () {
        $("#panel").slideToggle(400);
    });
});