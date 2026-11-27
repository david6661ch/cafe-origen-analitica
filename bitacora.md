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