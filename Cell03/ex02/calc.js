document.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const left = document.getElementById("left").value;
    const right = document.getElementById("right").value;
    const operator = document.querySelector("select").value;

    if (!/^\d+$/.test(left) || !/^\d+$/.test(right)) {
        alert("Error :(");
        return;
    }

    const a = Number(left);
    const b = Number(right);
    let result;
    switch (operator) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/": result = b === 0 ? "It's over 9000!" : a / b; break;
        case "%": result = b === 0 ? "It's over 9000!" : a % b; break;
    }
    console.log(result);
    alert(result);
});

setInterval(() => alert("Please, use me..."), 30000);
