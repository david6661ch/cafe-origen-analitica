const ventas = require("../src/datos.js");
const numeros = [10, 20, 30, 40, 50];
let total = 0;
for (const numero of ventas) {
    total += numero.precio
}console.log(total);
//bubble sort 
const numeros1 = [8,7,6,5,4,3,2,1];
let pares = []
let impares = []
let sumaPares = 0
let sumaImpares = 0 
 
for (const numero of numeros1){
    if (numero%2===0){
        pares.push(numero)
        sumaPares+= numero 
    } else {
        impares.push(numero)
        sumaImpares+= numero
    }
}
let comparaciones = 0
let intercambios = 0;
for (let i = 0; i < numeros.length - 1; i++) {
    let huboIntercambio = false;
    
    for (let j = 0; j < numeros.length - 1 - i; j++) {
        comparaciones++
        if (numeros[j] > numeros[j + 1]) {
            [numeros[j], numeros[j + 1]] = [numeros[j + 1], numeros[j]];
            huboIntercambio = true;
        }
    }
    if (!huboIntercambio) {
        break;
    } else {
        intercambios ++
    }
}
console.log(numeros);
console.log(intercambios, comparaciones);
//selection sort
const numeros2 = [12, 7, 25, 8, 30, 13, 42, 5];


for (let i = 0; i<numeros2.length-1;i++ ){
    let indiceMenor= i
    for (let j = i; j<numeros2.length-1;j++){
        if (numeros2[indiceMenor]>numeros2[j+1]){
            indiceMenor=j+1
        }
        
    }
    if (indiceMenor!==i){
        [numeros2[indiceMenor],numeros2[i]]=[numeros2[i],numeros2[indiceMenor]]
    }
    console.log(numeros2)
}
console.log(numeros)
//insertion sort
const personas = [
    { nombre: "Carlos", edad: 19, salario: 2500000 },
    { nombre: "Ana", edad: 19, salario: 3500000 },
    { nombre: "David", edad: 23, salario: 4000000 },
    { nombre: "Laura", edad: 21, salario: 2800000 },
    { nombre: "Andrés", edad: 19, salario: 3500000 },
    { nombre: "Zoe", edad: 19, salario: 3500000 },
    { nombre: "Ana", edad: 25, salario: 3500000 }
];

for (let i = 1; i < personas.length; i++) {
    let actual = personas[i];
    let posicion = i;
    for (let j = i - 1; j >= 0; j--) {
        if (actual.edad<personas[j].edad ||
        (actual.edad === personas[j].edad && ( actual.salario>personas[j].salario || (actual.salario===personas[j].salario && actual.nombre.localeCompare(personas[j].nombre, "es") < 0)))
        ) {
            personas[j + 1] = personas[j];
            posicion = j;
        }else {
            break
        }
    }
    personas[posicion]= actual 
}
console.log(personas)
const ventas = require("../src/datos.js");
const ciudad = "medellín"
const producto = "Origen Huila 500 g"
let ventasPorCiudad = []
for (const venta of ventas){
    if (venta.ciudad.trim().toLowerCase() === ciudad.trim().toLowerCase() && venta.producto.trim().toLowerCase() === producto.trim().toLowerCase()){
        ventasPorCiudad.push(venta)
    }
}
console.log(ventasPorCiudad)


