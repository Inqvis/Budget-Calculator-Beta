# Budget Calculator (CLP)

Aplicación web estática minimalista para planificar y controlar un presupuesto mensual en Pesos Chilenos (CLP). Todos los datos se procesan y guardan exclusivamente en el `localStorage` del navegador, sin servidores ni registro de cuentas.

## Flujo de la aplicación

1. **Términos y Condiciones (paso previo):** Contenedor inicial con lectura desplazable de las condiciones de uso y casilla obligatoria de aceptación (persistida en `budget_calculator_terms_v1`).
2. **Inicio:** Pantalla de bienvenida y acceso directo al flujo.
3. **Ingresos:** Registro y validación de ingresos en CLP con formato automático de miles.
4. **Categorías y Gastos:** Selección de categorías (placeholder) y registro de gastos **Fijos** o **Variables**, con marca opcional de **Gasto Hormiga**.
5. **Resumen y PDF:** Métricas de ingresos, gastos y balance proyectado, alertas de déficit y gasto hormiga, capacidad máxima de ahorro, barra de distribución y descarga local del resumen en PDF mediante `jsPDF` (`SHA-384`).

## Diseño e identidad visual

- **Estética minimalista clara:** Fondo papel alabastro (`#f2f2ef`), encabezado y pie en piedra cálida (`#e4e3dc`), tarjetas blancas (`#ffffff`) con bordes finos, esquinas redondeadas moderadas (`10px`) y sombras suaves, junto a botones de acción en arena cálido (`#edcca0`).
- **Tipografía:** *Space Grotesk* (títulos), *Plus Jakarta Sans* (interfaz) y *JetBrains Mono* (cifras y etiquetas).
- **Ícono y favicons:** Billetera minimalista con símbolo de ahorro en `assets/icon.svg`, `assets/favicon-32x32.png` y `assets/apple-touch-icon.png`.
- **Navegación legal:** Acceso en la misma pestaña a `privacy.html` desde el pie de página (y `terms.html` como documento independiente).

## Estructura del proyecto

- `index.html` — Aplicación principal (pasos 0 a 4)
- `privacy.html` / `terms.html` — Páginas legales
- `css/styles.css` / `css/print.css` — Estilos de pantalla e impresión
- `js/app.js`, `js/calculator.js`, `js/formatters.js`, `js/storage.js`, `js/pdf.js` — Lógica modular client-side
- `assets/` — Ícono vectorial y favicons PNG
- `tests/` — Pruebas unitarias en Node.js (`calculator.test.js`, `storage.test.js`)

## Almacenamiento local (`localStorage`)

- `budget_calculator_data_v1`: listas de ingresos y gastos registrados.
- `budget_calculator_terms_v1`: registro de aceptación de Términos y Condiciones.

## Uso local

Abre `index.html` directamente en tu navegador o sirve la carpeta con un servidor estático:

```bash
python -m http.server 8000
```

## Pruebas unitarias

```bash
node --test tests/*.test.js
```
