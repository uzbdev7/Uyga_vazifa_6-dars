let input = +prompt("Son kiriting:>>")
let result = ""

while (input > 0) {
    let qoldiq = input % 2     
    result = qoldiq + result    
    input = Math.floor(input / 2)
}

console.log("Ikkilikdagi ko'rinishi:", result)

