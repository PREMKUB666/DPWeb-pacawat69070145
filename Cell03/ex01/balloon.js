const balloon = document.getElementById("balloon");
const colors = ["red", "green", "blue"];
let size = 200;
let color = 0;

function resize(delta, direction) {
    size = Math.max(200, size + delta);
    if (size > 420) size = 200;
    color = (color + direction + colors.length) % colors.length;
    balloon.style.width = balloon.style.height = size + "px";
    balloon.style.backgroundColor = colors[color];
}

balloon.addEventListener("click", () => resize(10, 1));
balloon.addEventListener("mouseleave", () => resize(-5, -1));
