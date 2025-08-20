const average = function(arr) {
    let averageSum = 0
    for(let i = 0; i < arr.length; i++){
        averageSum += arr[i] 
    }
    return averageSum / arr.length
}

let arr = []
n = +prompt("Massivga nechta element kiritmoqchisiz:>>")

for(let i = 0; i < n; i ++){
    arr.push(Number(prompt(`arrayning ${i+1}-elementini kiriting:>>`)))
}

alert(average(arr))
