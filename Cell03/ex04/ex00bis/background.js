$("button").on("click", function () {
    $("body").css("background-color", randomColor());
});

function randomColor() {
    const hue = Math.floor(Math.random() * 360);
    return `hsl(${hue}, 70%, 75%)`;
}
