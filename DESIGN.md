# Diseño de Quadra

Reglas para que cualquier pantalla nueva se vea parte del mismo producto. Los valores viven en
[`src/styles.css`](src/styles.css); este archivo explica cómo usarlos.

## La idea

El logo de Quadra son cuatro arcos que forman un círculo. En el producto ese círculo es real: cuatro
empresas que se deben entre sí. Por eso el arco con puntas redondas es la forma de la marca y siempre
representa algo:

- **Portada:** cada arco es una deuda y su grosor es el monto. Al compensar, los arcos se achican.
- **Panel de empresa:** cada segmento del anillo es una empresa que ya aceptó.
- **Detalle de una cadena:** cada arco es un tramo de deuda entre dos empresas.

No uses el arco como adorno. Si no representa un dato, no va.

## Color

| Token | Claro | Uso |
| --- | --- | --- |
| `--q-copper` | `#a4532f` | Marca, acción principal, lo propio de la empresa que mira |
| `--q-ink` | `#17191d` | Texto, contrapartes, botón sobre cobre |
| `--q-ground` | `#ffffff` | Fondo de página |
| `--q-mist` | `#edf0f2` | Fondo de secciones secundarias |
| `--q-panel` | `#ffffff` | Paneles y tarjetas |
| `--q-line` | `#d3d9de` | Bordes y divisiones |
| `--q-muted` | `#535a62` | Texto secundario |
| `--q-accent-text` | `#96481f` | Texto cobre sobre fondo claro (enlaces, montos propios) |

Los tokens de superficie y texto cambian solos en modo oscuro (`html.dark-theme`). Los de marca no.

Código de color dentro de la app, igual en todos los gráficos:

- **Cobre:** la empresa que está mirando.
- **Grafito:** sus contrapartes directas.
- **Gris:** el resto de la red, con identidad protegida.
- **Verde:** deuda que se cancela o cadena completa. **Rojo:** vencido. **Ámbar:** falta una respuesta.

El cobre a pantalla completa se reserva para la portada, el cierre y el panel principal de cada
tablero (`.lead-panel`). Uno por pantalla.

Cytoscape y el anillo de cadena dibujan con valores escritos en TypeScript porque no leen variables
CSS. Si cambiás un color, actualizá también `my-network.component.ts`, `network.component.ts` y
`chain-ring.component.ts`.

## Tipografía

Una sola familia: **Archivo Variable** (incluida en el proyecto, no se pide a Google). La jerarquía
sale del peso y del ancho (`font-stretch`), no de mezclar fuentes.

- Títulos: peso 640 a 660, ancho 106 a 112 %, interletra negativa.
- Texto: peso 400 a 450, 16 px o más, líneas de hasta 65 caracteres.
- Montos: cifras tabulares, ya activas en `body`. En tablas van alineados a la derecha.

## Montos y fechas

Usá siempre los pipes de [`src/app/core/format.ts`](src/app/core/format.ts):

```html
{{ o.balance | money: o.currency : 2 }}   <!-- Bs 26.112,00 -->
{{ ch.first_due_date | day }}             <!-- 4 sept 2026 -->
```

Siguen el idioma activo y ponen un espacio que no se corta entre la moneda y el número.

## Clases compartidas

| Clase | Para qué |
| --- | --- |
| `.page` | Contenedor de cada pantalla interna, alineado con el encabezado |
| `.section-title`, `.section-text` | Título y bajada de sección |
| `.panel` | Superficie con borde |
| `.lead-panel`, `.lead-label`, `.lead-amount`, `.lead-note` | El dato más importante del tablero |
| `.figures` | Fila de cifras con su etiqueta |
| `.status-chip.status-*` | Estado de una obligación o propuesta |
| `.empty` | Estado vacío: dice qué hacer, no solo que no hay datos |
| `.table-scroll`, `.full-width-table` | Tablas |
| `.stack-table` | Tabla que en el celular pasa a filas apiladas. Cada celda lleva `data-label` |
| `.q-btn`, `.q-btn--ink`, `.q-btn--ghost` | Botones de la portada y el encabezado |

Dentro de la app los botones son los de Angular Material, ya adaptados a la marca.

## Movimiento

- Se anima lo que cambia de estado (los arcos al compensar, un botón al presionarlo), no la entrada de
  cada sección.
- Curva `--q-ease-out`. Los botones responden en 160 ms.
- `prefers-reduced-motion` está respetado en forma global y en el círculo de la portada.

## Textos

- Voseo en español: "Registrá", "Podés". Todo texto tiene versión en inglés.
- "Quadra" en minúsculas dentro de una oración. En mayúsculas solo el logo.
- Un botón dice qué va a pasar: "Aceptar y cerrar cadena", no "Continuar".
- Sin promesas que el producto no cumple. Los ejemplos de la portada están marcados como ficticios.

## Qué evitar

- Grillas de tarjetas iguales con un ícono arriba.
- Etiquetas chicas en mayúsculas sobre los títulos y numeración decorativa (01, 02, 03).
- Texto con degradado, efecto vidrio y bordes de color al costado de una tarjeta.
- Cifras o testimonios inventados.

## Antes de publicar un cambio

- Probá en 390 px y en 1440 px, en claro y en oscuro, en español y en inglés.
- Recorré la pantalla con la tecla Tab: el foco siempre tiene que verse.
- Contraste mínimo 4,5:1 en texto y 3:1 en texto grande.
