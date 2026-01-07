const toCelsius= (inputUnit, inputValue)=>{
  if(inputUnit==="Celsius")
    return inputValue;
  else if(inputUnit==="Fahrenheit")
    return (inputValue - 32)/1.8;

  else return inputValue - 273.15;
}

const convertTemperature=(c, unit)=>{
  if(unit==="Celsius") return c;
  if(unit==="Fahrenheit") return (c * 1.8) + 32; 
  if(unit==="Kelvin") return c + 273.15;
}

const getTemperature= ()=>{
  const inputTemp= document.getElementsByClassName("inputTemperature")[0].value;
  const inputValue= Number(inputTemp);
  const inputUnit=document.getElementsByClassName("from")[0].value;

  if(isNaN(inputValue) || inputTemp.length===0) {
    alert("Invald Input");
    return;
  }
  const outputUnit= document.getElementsByClassName("to")[0].value;
  const c= toCelsius(inputUnit, inputValue);
  if(c < -273.15){
    alert("Temperature cannot be below absolute zero.");
    return;
  }

  let res= Number(convertTemperature(c, outputUnit));

  document.getElementsByClassName("result")[0].innerHTML= res.toFixed(2);
}
