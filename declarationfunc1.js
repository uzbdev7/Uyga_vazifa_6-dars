function findMaxOfThree(a,b,c) {
    if(a >= b && a >=c){
        return a;
    }else if(b>=a && b >= c){
        return b;
    }else if(c >= a && c >= b){
        return c;
    }  
}
a = +prompt("1-sonni kiriting:>>")
b = +prompt("2-sonni kiriting:>>")
c = +prompt("3-sonni kiriting:>>")

alert(findMaxOfThree(a,b,c))
