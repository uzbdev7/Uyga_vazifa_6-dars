let input = +prompt("Son kiriting:>>")
let max = 0

while (input > 0) {
    let son = input % 10  
    if (son > max) {
        max = son
    }
    input = Math.floor(input / 10) 
}

console.log("Eng katta raqam:", max)
