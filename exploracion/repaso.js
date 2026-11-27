const numeros = [10, 20, 30, 40];

for (const i in numeros) {
    console.log(i);
}

for (const i of numeros) {
    console.log(i);
}
const cantidad = 20;
for (let i = 1; i<=cantidad; i++){
    let resultado = ""
    for (let j = 1; j<=i; j++){
        resultado+= "hola "
        
    }
    console.log(resultado)
}

const persona = {
    nombre: "Carlos",
    edad: 24,
    activo: true
};

for (const clave in persona) {
    console.log(clave);
    console.log(persona[clave]);
    console.log(persona.clave);
}