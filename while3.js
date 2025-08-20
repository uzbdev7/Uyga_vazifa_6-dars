let N = +prompt("N sonini kiriting:>>")
for (let count = 2; count <= N; count++) {   
    let tub = true

    for (let i = 2; i < count; i++) {
        if (count % i === 0) { 
            tub = false       
            break               
        }
    }

    if (tub) {
        console.log(count)
    }
}
