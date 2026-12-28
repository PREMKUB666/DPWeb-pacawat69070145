const list = $("#ft_list");
const cookieName = "jqueryTasks=";
const saved = document.cookie.split("; ").find(item => item.startsWith(cookieName));
const tasks = saved ? JSON.parse(decodeURIComponent(saved.slice(cookieName.length))) : [];

function save() {
    const value = encodeURIComponent(JSON.stringify(tasks));
    document.cookie = cookieName + value + "; Max-Age=31536000; SameSite=Lax";
}

function addTask(text) {
    const item = $("<div>").text(text);
    item.on("click", function () {
        if (!confirm("Remove this task?")) return;
        tasks.splice(item.index(), 1);
        item.remove();
        save();
    });
    list.prepend(item);
}

tasks.slice().reverse().forEach(addTask);

$("button").on("click", function () {
    const text = prompt("New task")?.trim();
    if (!text) return;
    tasks.unshift(text);
    addTask(text);
    save();
});
