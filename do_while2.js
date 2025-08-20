let N = +prompt("N sonini kiriting:>>")
let a = 0
let b = 1
do {
    if (a <= N) {
        console.log(a) 
    }
    let next = a + b 
    a = b             
    b = next            
} while (a <= N)



