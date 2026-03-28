document . write( "hola mundo :v" );
let a=30;
let b=37;
let resultado=a+b;
document.write(resultado);
let num1=5;
let num2=10;
num1=num1+1;
num2=num2+5;
document.write("num1= "+num1+"<br>");
document.write("num2= "+num2);
let nro1=10;
let nro2=5;
let mult=nro1*nro2;
document.write("nro1="+nro1+"<br>");
document.write("nro2="+nro2+"<br>");
document.write("mult="+mult);
let num=prompt("ingresa un numero:");
alert("el numero ingresado es:"+num);
let num0=10;
let res= num*num0;
document.write(res);
let x=parseInt(prompt("ingrese un numero x"));
let y=parseInt(prompt("ingrese un numero y"));
let result=x+y;
console.log("la suma es: "+result); 
let number=parseInt(prompt("ingresa un numero: "));
if(number>10){
  alert ("el numero es mayor a 10"); 
}
let edad=parseInt(prompt("ingresa tu edad: "));
if(edad>=18){
    alert("usted es mayor de edad");
}
else{
    alert("usted es menor de edad");
}
let numerito1=parseInt(prompt("ingrese el primer numero: "));
let numerito2=parseInt(prompt("ingrese el segundo numero: "));
if(numerito1>numerito2){
    alert("mayor:"+numerito1+"menor: "+numerito2);
} 
else if(numerito2>numerito1){
    alert("mayor:"+numerito2+"menor:"+numerito1);
}
else{
    alert("ambos numeros son iguales");
}
let Aa= parseInt(prompt("numero1: "));
let Ab= parseInt(prompt("numero2: "));
let Ac= parseInt(prompt("numero3:"));
let numbers=[Aa,Ab,Ac];
numbers.sort((x,y)=>y-x);
alert("ordenados de mayor a menor:"+numbers);
let numersito=parseInt(prompt("ingresa un numero: "));
if(numersito>0){
    alert("es positivo");
}
    else if(numersito<0){
        alert("es negativo");
    }
    else{
        alert("es cero");
    }
let numerr=parseInt(prompt("ingresa un numero:"));
if (numerr%2===0){
    alert("es par");

}
else{
    alert("es impar");
}
