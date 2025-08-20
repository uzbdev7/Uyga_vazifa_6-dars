function checkDigitSum(son) {
    let kaskad = 0
    for( key of son) {
         kaskad += parseInt(key)
    }
    if(kaskad >= 20) return "katta"
    else if(kaskad >= 10) return "ortacha"
    else return "kichik"
}

son = prompt("son kiriting:>>")
alert(checkDigitSum(son))
