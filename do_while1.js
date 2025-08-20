let N = +prompt("Son kiriting:>>")
let sum = 0

do {
    sum += N % 10
    N = Math.floor(N / 10)  
} while (N > 0)

if (sum % 2 === 0) {
    console.log("Juft")
} else {
    console.log("Toq")
}
