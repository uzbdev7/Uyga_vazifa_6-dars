let N = +prompt("Son kiriting:>>")
let arr = []


for(let i = 1; i < N; i++){
    let copy = i
    let sum = 0

    while(copy){
        sum += Math.pow(copy%10,String(i).length) 
        copy = parseInt(copy/10)
    }
    if(sum === i){
     arr.push(i)
    }

}
alert(arr.join(","))


