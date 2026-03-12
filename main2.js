function farenheitchange (celsius){
    let farenheit = celsius * 1.8 + 32;


    return farenheit
}

let celsius = 25;
console.log(`La temperatura en farenheit es ${farenheitchange(celsius)}`)