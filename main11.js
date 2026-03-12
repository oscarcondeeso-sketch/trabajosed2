function inversoSigno(n) {
  if (typeof n != "number") {
    return "no es un numero, bakas";
  } else {
    return n * -1;
  }
}

console.log(inversoSigno(2));
