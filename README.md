# Papel de Sobra — web

Web escaparate de la editorial Papel de Sobra (papeldesobra.com), en Next.js
con exportación estática para Cloudflare Pages.

## Desarrollo

```bash
npm install
npm run dev
```

## Publicación

```bash
npm run build   # genera out/
```

El despliegue previsto es Cloudflare Pages conectado a este repo: cada
cambio aprobado en la rama principal se publica solo. Antes de conectar
el despliegue hay que incorporar al repo las carpetas `habitos/` y
`tarot/` y el archivo `_redirects` de la web actual, o esas páginas
desaparecerían de papeldesobra.com.

## Catálogo

Los datos de los libros viven en `lib/books.ts` y se editan en el repo.
No se publican ISBN ni precios sin verificar. Las portadas viven en
`public/images/`.
