document.querySelector("button").addEventListener("click", () => {
    document.body.style.backgroundColor = randomColor();
});

function randomColor() {
    const hue = Math.floor(Math.random() * 360);
    return `hsl(${hue}, 70%, 75%)`;
}
