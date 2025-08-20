function paskal(n) {
    let space = " "
    for(let i = 0; i < n; i++){
        let son = " "
        let qator = 1
        for(let j = 0; j <= i; j++){
            son += qator + " "
            qator = qator*((i-j)/(j+1)) 
        }
        space += son + "\n"
    }
    return space
}
n = +prompt("Son kiriting:>>")
alert(paskal(n))
