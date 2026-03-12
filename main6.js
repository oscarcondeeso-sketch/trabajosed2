function aplicarDescuento(precio, descuento) {

    let precioFinal
    
    precioFinal = precio - precio * (descuento/100)

    return precioFinal
}

let p1 = 100
let d1 = 15

console.log(aplicarDescuento(p1, d1))