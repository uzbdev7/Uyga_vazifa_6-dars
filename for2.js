function kvadrat(son) {
    let arr = []
    for(let i = 1; i<son; i++){
        let n = Math.pow(i,2);

        if(n < son){
            arr.push(n)
        }
    }
    return arr.split("").join("")
}
son = +prompt("Sonni kiriting:>>")
alert(kvadrat(son))
