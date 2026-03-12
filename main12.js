function cambioHora(minutos) {
  let horaTrunc = 0;
  let hora = 0;
  let minutosFinal = 0;
  if (numberChecker(minutos) == false) {
    return "no es un numero";
  } else {
    hora = minutos / 60;
    horaTrunc = Math.trunc(hora);
    minutosFinal = hora % horaTrunc;
  }
}

function numberChecker(numero) {
  if (typeof numero != "number") {
    return false;
  } else {
    return true;
  }
}

console.log(cambioHora(120));
