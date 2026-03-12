function factorial(num) {
    let res = 1;
    if  (num > 0){
     for (let index = 1; index <= num; index++) {
       res = res * index
     
       
    }
    return res;
    }
    else{
        console.log(`${num} es un numero negativo`)
        
    }
}

let num = 0;
console.log(`el factorial de ${num} es ${factorial(num)}`)