let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));

let numeros = [num1, num2, num3];

if (num1 === num2 && num2 === num3) {
    console.log("Todos los números son iguales:", num1, num2, num3);
} else {

    // Ordenar de menor a mayor
    let menorMayor = [...numeros].sort((a, b) => a - b);

    // Ordenar de mayor a menor
    let mayorMenor = [...numeros].sort((a, b) => b - a);

    console.log("Ordenados de mayor a menor:");
    console.log(mayorMenor.join(", "));

    console.log("Ordenados de menor a mayor:");
    console.log(menorMayor.join(", "));
}