$(document).ready(function () {
    console.log("Part 5 – Accordion Menu loaded");

    $(".accordion-header").on("click", function () {
        const content = $(this).next(".accordion-content");

        $(".accordion-content").not(content).slideUp(300);

        content.slideToggle(300);
    });
});