# Fine Sport — web gratuita

## Qué incluye
- Inicio moderno/clásico inspirado en el logo.
- Catálogo por categorías: Remeras, Buzos, Pantalones, Joyas, Accesorios y Promos.
- Destacados y promociones.
- Carrito que guarda los productos en el navegador.
- Precio mayorista automático desde 5 unidades del MISMO producto.
- Pedido completo enviado por WhatsApp.
- Diseño responsive para celular y PC.

## Cambiar el WhatsApp
Abrí `script.js` y buscá:
`const WHATSAPP_NUMBER = "549XXXXXXXXXX";`

Reemplazalo por el número real de Fine Sport, sin +, espacios ni guiones.

## Cambiar productos
En `script.js`, dentro de `const products = [...]`, cada producto tiene:
- name: nombre
- category: categoría
- price: precio minorista
- wholesale: precio por unidad desde 5 iguales
- badge: etiqueta
- img: foto

## Publicarla gratis
Una opción sencilla es GitHub Pages:
1. Crear una cuenta en GitHub.
2. Crear un repositorio nuevo.
3. Subir `index.html`, `styles.css`, `script.js` y `fine-sport-logo.jpg`.
4. Ir a Settings → Pages.
5. Elegir "Deploy from a branch", seleccionar `main` y guardar.
6. GitHub te dará una dirección pública gratuita.

Más adelante podés comprar un dominio propio (por ejemplo, finesport.com.ar) si querés.
