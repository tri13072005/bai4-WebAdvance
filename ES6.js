var hello = (name, message) => {
    console.log("Hello " + name + ", ban that " + message);
}
hello("Tri", "dep trai");

const ktraChanLe = (number) => {
    if (number % 2 == 0) {
        return true;
    } else {
        return false;
    }
} 
console.log(ktraChanLe(5));
console.log(ktraChanLe(4));



// Toán tử 3 ngôi (1 dạng của if else)

const check = (so) => {
    return (so % 2 == 0) ? console.log(so + " la so chan") : console.log(so + " la so le"); 
}

check (4);
check (9);