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

Cloudflare Pages está conectado a este repo y la rama de producción es
`main`: cada cambio aprobado en la rama principal se publica solo en
papeldesobra.com. Las páginas `public/habitos/` y `public/tarot/` forman
parte del repo y se sirven en papeldesobra.com/habitos y
papeldesobra.com/tarot; no deben borrarse.

## Catálogo

Los datos de los libros viven en `lib/books.ts` y se editan en el repo.
No se publican ISBN ni precios sin verificar. Las portadas viven en
`public/images/`.
