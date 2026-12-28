const on = (selector, type, fn) => document.querySelector(selector).addEventListener(type, fn);

on('#paint', 'click', () => {
    const hue = Math.floor(Math.random() * 360);
    document.body.style.backgroundColor = 'hsl(' + hue + ', 72%, 75%)';
});
