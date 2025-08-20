const perfectNumber = son =>{
    let sum = 0
    for(let i = 1; i < son-1;i++){
        if(son % i == 0)
            sum += i
    }
    if(sum == son){
        return true
    }else
        return false
} 
alert(perfectNumber(6))