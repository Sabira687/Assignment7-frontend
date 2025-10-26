$(document).ready(function () {
    console.log("Part 3 – DOM Manipulation loaded");

    $("#addItem").on("click", function () {
        $("#itemList").append("<li>New item added at the end</li>");
    });

    $("#prependItem").on("click", function () {
        $("#itemList").prepend("<li>New item added at the beginning</li>");
    });

    $("#removeItem").on("click", function () {
        $("#itemList li:last-child").remove();
    });

    $("#changeImg").on("click", function () {
        $("#mainImage").attr("src", "cat2.jpeg");
    });

    $("#changeLink").on("click", function () {
        $("#dynamicLink")
            .attr("href", "https://openai.com")
            .text("OpenAI");
    });

    $("#nameInput").on("input", function () {
        $("#namePreview").text($(this).val() || "–");
    });

    $("#emailInput").on("input", function () {
        $("#emailPreview").text($(this).val() || "–");
    });
});