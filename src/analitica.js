const {ventas}= require('./datos.js')

const normalizarTexto = (texto) => {
    return texto.trim().toLowerCase()
}

function valorVenta(venta){
    return venta.cantidad*venta.precio
}

console.log(valorVenta(ventas))