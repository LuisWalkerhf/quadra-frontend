# Quadra: frontend

Aplicación web de Quadra: la portada pública y los paneles de empresa y de administración. Está hecha
con Angular 22 y Angular Material, y usa la API de
[quadra-backend](https://github.com/rdiegomg/quadra-backend).

## Empezar

```bash
npm install
npm start
```

Abre en `http://localhost:4200` y espera la API en `http://localhost:8000/api`. La portada y la guía
funcionan sin la API.

| Comando | Qué hace |
| --- | --- |
| `npm start` | Servidor de desarrollo |
| `npm run build` | Versión de producción en `dist/` |
| `npm test` | Pruebas |

Las direcciones de la API están en `src/environments/`. En producción hay dos: la real y la del modo
demo.

## Dónde está cada cosa

```
src/
  styles.css                 Tokens de diseño y clases compartidas
  material-theme.scss        Base de Angular Material
  app/
    app.*                    Encabezado, menú y aviso de modo demo
    core/                    API, sesión, idioma, tema y formatos
      format.ts              Pipes de montos y fechas
      i18n.ts                Textos de la app en español e inglés
    shared/                  Logo y anillo de votos
    features/
      landing/               Portada
      guide/                 Guía de uso
      auth/                  Ingreso y registro
      company/               Panel de empresa, obligaciones, mapa, acta
      admin/                 Panel y red del administrador
```

## Cambios frecuentes

- **Textos de la portada:** `features/landing/landing.content.ts`.
- **Empresas y montos del ejemplo de la portada:** `features/landing/sample-circle.ts`. El círculo, el
  mapa, la vista de privacidad y el acta se calculan desde ahí.
- **Textos de la guía:** `features/guide/guide.content.ts`.
- **Textos del resto de la app:** `core/i18n.ts`. Cada clave va en español y en inglés.
- **Colores, tamaños y formas:** `src/styles.css`.

Antes de hacer una pantalla nueva, leé [DESIGN.md](DESIGN.md).

## Publicación

Vercel usa la configuración de `vercel.json`. La imagen para compartir en redes es
`public/assets/og.png`. Si cambia el dominio, actualizá las direcciones `og:` de `src/index.html`.
