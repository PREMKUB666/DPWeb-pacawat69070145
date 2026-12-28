const on = (selector, type, fn) => $(selector).on(type, fn);

const circle = $('#balloon')[0];
const palette = ['red', 'green', 'blue'];
let index = 0;
function change(growing) {
    const next = circle.offsetWidth + (growing ? 10 : -5);
    const pixels = next > 420 || next < 200 ? 200 : next;
    index = (index + (growing ? 1 : 2)) % 3;
    Object.assign(circle.style, {
        width: pixels + 'px',
        height: pixels + 'px',
        backgroundColor: palette[index]
    });
}
on('#balloon', 'click', () => change(true));
on('#balloon', 'mouseleave', () => change(false));
