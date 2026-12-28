const on = (selector, type, fn) => $(selector).on(type, fn);

on('#paint', 'click', () => {
    const hue = Math.floor(Math.random() * 360);
    $('body').css('background-color', 'hsl(' + hue + ', 72%, 75%)');
});
