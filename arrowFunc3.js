const longWord = str => {
    let soz = str.split(" ")
    let max = soz[0]

    for(let i = 1; i < soz.length; i++){
        if(soz[i].length > max.length){
            max = soz[i]
        }
    }
    return max
}
soz = prompt("Satr kiriting:>>")

alert(longWord(soz))
