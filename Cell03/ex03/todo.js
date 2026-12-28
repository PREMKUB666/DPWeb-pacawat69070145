const list = document.getElementById("ft_list");
const cookieName = "tasks=";
const saved = document.cookie.split("; ").find(item => item.startsWith(cookieName));
const tasks = saved ? JSON.parse(decodeURIComponent(saved.slice(cookieName.length))) : [];

function save() {
    const value = encodeURIComponent(JSON.stringify(tasks));
    document.cookie = cookieName + value + "; Max-Age=31536000; SameSite=Lax";
}

function addTask(text) {
    const item = document.createElement("div");
    item.textContent = text;
    item.addEventListener("click", () => {
        if (!confirm("Remove this task?")) return;
        tasks.splice(Array.from(list.children).indexOf(item), 1);
        item.remove();
        save();
    });
    list.prepend(item);
}

tasks.slice().reverse().forEach(addTask);

document.querySelector("button").addEventListener("click", () => {
    const text = prompt("New task")?.trim();
    if (!text) return;
    tasks.unshift(text);
    addTask(text);
    save();
});
