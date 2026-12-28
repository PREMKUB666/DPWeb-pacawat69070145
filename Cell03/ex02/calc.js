const on = (selector, type, fn) => document.querySelector(selector).addEventListener(type, fn);

const operations = {
    '+': (x,y) => x+y,
    '-': (x,y) => x-y,
    '*': (x,y) => x*y,
    '/': (x,y) => x/y,
    '%': (x,y) => x%y
};
on('#math', 'submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = ['left','right'].map(key => data.get(key).trim());
    if (!values.every(value => /^\d+$/.test(value) && Number.isSafeInteger(Number(value)))) {
        alert('Error :(');
        return;
    }
    const [x,y] = values.map(Number);
    const op = data.get('op');
    const answer = y === 0 && '/%'.includes(op) ? "It's over 9000!" : operations[op](x,y);
    console.log(answer);
    alert(answer);
});
setInterval(() => alert('Please, use me...'), 30000);
