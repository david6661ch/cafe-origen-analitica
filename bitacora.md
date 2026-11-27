# Café Origen 

## Diccionario de datos

| Propiedad | Tipo | Significado |
|---|---|---|
| id | Numérico | Un número único para el ingreso de cada venta |
| fecha | Cadena | Indica la fecha de ingreso de la venta | 
| Cliente | cadena | Identificador único de cliente | 
| producto | cadena | Tipo de producto vendido | 
| ciudad | cadena | En donde se vendió el producto | 
| cantidad | número | Cuantas unidades se vendieron de ese producto |
| precio | número | Precio unitario de cada producto | 

## Casos borde detectados

id y precio no presentan irregularidades, producto está establecido con un formato, pero en el caso de los clientes, algunos se repiten; en caso de ciudad, no tienen el mismo formato; y algunas cantidades están establecidas en cero, complicando algunas operaciones si no se tiene cuidado con ellas. 

En el caso de ciudad, se puede formatear para que cumpla con las condiciones de comparación. 

## Prueba de funciones

|---| Arreglo completo (ventas) | Arreglo de un solo elemento (objeto de ventas con el id: 1) | Arreglo de un solo elemento (objeto de ventas con el id: 8) | Arreglo con un único valor | Arreglo vacío | 
|---|---|---|---|---|---|
| totalVendido | 985000 | 84000 | 0 | Error | 0 |
| unidadesVendidas | 21 | 2 | 0 | Error | 0 |
| ventaMayor | El objeto con el id 10 | El objeto con el id 1 | El objeto con el id 8 | Error | undefined |
| ticketPromedio | 89545.45 | 84000.00 | NaN | Error | NaN |
| ventasPorCiudad | 356000 | 84000 | 0 | Error | 0 |

El error que aparece es por la función normalizarTexto, ya que se usa en varias funciones más 