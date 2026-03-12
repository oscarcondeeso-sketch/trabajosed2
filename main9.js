function calcularIMC(peso, altura) {
  let IMC = 0;

  IMC = peso / (altura ^ 2);

  return IMC;
}

let p1 = 86;
let h1 = 1.78;

console.log(calcularIMC(p1, h1));
