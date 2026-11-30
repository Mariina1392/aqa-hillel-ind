function printWithDelay(text, delay) {
    setTimeout(() => {
        console.log(text);
    }, delay);
}

printWithDelay("Hello", 1000);
printWithDelay("World", 2000);