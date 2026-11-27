const {ventas}= require('./datos.js')

const normalizarTexto = (texto) => {
    return texto.trim().toLowerCase()
}

function valorVenta(venta){
    return venta.cantidad*venta.precio
}

function totalVendido(ventas){
    let total = 0;
    for (const venta of ventas) {
        total+=valorVenta(venta)
    }
    return total 
}

function unidadesVendidas(ventas){
    let total = 0
    for (const venta of ventas) {
        total += venta.cantidad
    }
    return total 
}

function ventaMayor(ventas){
    let mayor = ventas[0]
    for (const venta of ventas) {
        if (valorVenta(venta)>valorVenta(mayor))mayor = venta
    }
    return mayor
}

function ticketPromedio(ventas){
    let promedio = 0
    let contador = 0
    for (const venta of ventas) {
        promedio += valorVenta(venta)
        if (valorVenta(venta)>0)contador++
    }
    promedio= promedio/contador 
    return promedio.toFixed(2)
}

function ventasPorCiudad(ciudad, ventas){
    let ciudadNormalizada = normalizarTexto(ciudad)
    let sumaCiudad = 0
    for (const venta of ventas) {
        if (ciudadNormalizada === normalizarTexto(venta.ciudad)){
            sumaCiudad += valorVenta(venta)
        }
    }
    return sumaCiudad
}

const totales = {
    totalVendido: totalVendido(ventas),
    unidadesVendidas: unidadesVendidas(ventas),
    ventaMayor: ventaMayor(ventas),
    ventaPromedio: ticketPromedio(ventas),
    ventasPorCiudad: ventasPorCiudad("Medellín",ventas)

}
console.log(totales);
