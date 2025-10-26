$(document).ready(function () {
    console.log("jQuery is ready!");

    $("#changeText").on("click", function () {
        $("#text-id").text("This text was changed using .text()");
        $(".text-class").html("<em>This paragraph was updated using .html()</em>");
    });

    $("#changeStyle").on("click", function () {
        $("p").css({
            color: "#1e3a8a",
            backgroundColor: "#e0f2fe",
            padding: "6px 8px",
            borderRadius: "4px"
        });
    });
});