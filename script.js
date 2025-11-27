function calcualteBMI() {
  console.log("llega")
  const peso = parseFloat(document.getElementById("weight").value);
  const altura = parseFloat(document.getElementById("height").value)/100 ;

  console.log(`Peso: ${peso}\nAltura: ${altura}`)

  if (peso && altura) {
    const bmi = peso / Math.pow(altura,2);
    console.log(bmi);
    document.getElementById("result").textContent = `El resultado es: ${bmi}`;
  }else{
    console.log("paila")
  }
}
