const balloon = $("#balloon");
const colors = ["red", "green", "blue"];
let size = 200;
let color = 0;

function resize(delta, direction) {
    size = Math.max(200, size + delta);
    if (size > 420) size = 200;
    color = (color + direction + colors.length) % colors.length;
    balloon.css({ width: size, height: size, backgroundColor: colors[color] });
}

balloon.on("click", () => resize(10, 1));
balloon.on("mouseleave", () => resize(-5, -1));
