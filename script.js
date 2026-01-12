const display = document.getElementById("display")

function appendToDisplay(input) {
    display.value += input;
}

function allClear(input) {
    display.value = "";
}

function Calculate() {
    display.value = eval(display.value);
}

function deleteOne() {
    display.value = display.value.slice(0,-1);
}