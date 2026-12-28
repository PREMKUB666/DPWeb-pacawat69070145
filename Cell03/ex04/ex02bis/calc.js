$("form").on("submit", function (event) {
    event.preventDefault();
    const left = $("#left").val();
    const right = $("#right").val();
    const operator = $("select").val();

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
