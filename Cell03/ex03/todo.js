const on = (selector, type, fn) => document.querySelector(selector).addEventListener(type, fn);

const list = document.querySelector('#ft_list');
const key = 'pacawatNotes';
function save() {
    const labels = Array.from(list.children, row => row.textContent);
    const json = JSON.stringify(labels);
    try { localStorage.setItem(key, json); } catch {}
    document.cookie = key + '=' + encodeURIComponent(json) + '; max-age=31536000; SameSite=Lax';
}
function add(label) {
    const row = document.createElement('div');
    row.textContent = label;
    list.prepend(row);
}
on('#new','click', () => {
    const text = prompt('What needs doing?')?.trim();
    if (!text) return;
    add(text);
    save();
});
on('#ft_list','click', event => {
    const item = event.target;
    if (item.parentNode === list && confirm('Delete this task?')) {
        item.remove();
        save();
    }
});
let saved;
try { saved = localStorage.getItem(key); } catch {}
try {
    const cookie = document.cookie.split('; ').find(s => s.startsWith(key + '='));
    const items = JSON.parse(saved || decodeURIComponent(cookie?.split('=')[1] || '[]'));
    items.reverse().forEach(add);
} catch {}
