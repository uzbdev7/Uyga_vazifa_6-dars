const raqam = son =>{
    let kopaytma = 1
    for(let i = 0; i < son.length; i++){
        kopaytma *= Number(son[i])
    }
    return kopaytma
}
let son = prompt("Son kiriting:>>")
alert(raqam(son))
