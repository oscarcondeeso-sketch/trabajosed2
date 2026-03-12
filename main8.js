function Aplaudir(aplausos) {

    let Plas = ''
    for (let index = 0; index < aplausos; index++) {
        
        Plas = Plas + "¡Plas!"
        
    }

    return Plas

}

console.log(Aplaudir(4))