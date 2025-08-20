function karraliklar(son) {
     let sum = 0
    for(let i = 1; i <= son; i++) {
        if(i % 3 == 0 || i % 5 == 0) {
            sum += i
        }
    }
    return "Natija:",sum
}
son = +prompt("Son kiriting:>>")
alert(karraliklar(son))