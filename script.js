function addValue(value) {
    document.getElementById("output").innerHTML += value;
}

function calculate() {
    let expression = document.getElementById("output").innerHTML;

    let result = eval(expression);

    document.getElementById("output").innerHTML = result;
}