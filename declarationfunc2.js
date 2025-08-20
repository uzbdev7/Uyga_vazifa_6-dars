function checkStringLength(str) {
    if(str.length % 2){
        return "Toq uzunlik"
    }else{
        return "Juft uzunlik"
    }
}
satr = prompt("Satr kiriting:>>")
alert(checkStringLength(satr))
