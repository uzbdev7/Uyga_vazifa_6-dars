const belgi = function(parol) {
    if(parol.length >= 8) {
        return "Yaroqli parol"
    }
    else{
         return "Yaroqsiz parol"
        }   
       
}

parol = prompt("Parol kiriting:>>")
alert(belgi(parol))
