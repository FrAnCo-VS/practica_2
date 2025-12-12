function fizzBuzz() {
    let texto = "";
    for (let i = 1; i <= 100; i++) {
        if(i % 3 === 0 && i % 5 === 0) texto += "fizzBuzz";
        else if (i % 3 === 0) texto += "Fizz";
        else if (i % 5 === 0) texto += "Buzz";
        else texto += i;
        texto += "\n";
    }
    document.getElementById("resultado").innerText = texto;
}