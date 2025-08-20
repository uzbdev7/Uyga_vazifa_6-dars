const isPalindrom = function(son) {
    if(son.split("").reverse().join("") == son){
        return "Is palindrom"
    }else return " Not palindrom"
}
son = prompt("sonni kiriting:>>")

alert(isPalindrom(son))