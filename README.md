# Curser Tower Defense | Value List

Actualización beta de la calculadora de trades.

## Archivos

- `index.html`: estructura de la página y ventana de selección de unidades.
- `styles.css`: diseño adaptable a móvil y escritorio.
- `app.js`: ofertas Mío/Suyo, selector, suma automática y resultado W/F/L.

## Cómo probar

1. Reemplazá `index.html`, `styles.css` y `app.js` en la raíz del repositorio de GitHub.
2. Confirmá los cambios con **Commit changes**.
3. Esperá a que GitHub Pages publique la actualización.
4. Abrí la página y entrá en **Calculadora**.
5. En cada lado, tocá **Add units**.
6. Como todavía no se cargaron unidades reales de Curser Tower Defense, usá **Add custom unit for testing** para crear unidades temporales.
7. Agregá unidades a ambos lados y comprobá que los totales y la diferencia cambien automáticamente.
8. Usá **Clear** para vaciar cada oferta o la × de una unidad para quitarla individualmente.

## Valores de prueba

Ejemplo:
- Your offer: 920
- Their offer: 1,530
- Resultado esperado: **You win**, diferencia `+610`.

Se aceptan números y abreviaturas como `25k`, `1.5m` y `2b` en el formulario de unidades de prueba.

## Importante

- El catálogo de unidades reales está vacío intencionalmente.
- No se agregaron nombres, imágenes, valores ni demandas inventados.
- Las unidades personalizadas son temporales: sirven solamente para probar la calculadora y no se guardan ni se publican en el catálogo.
- El resultado W/F/L es una comparación matemática de los valores cargados, no una recomendación oficial de trade.
- La pestaña de favoritos está preparada visualmente; se completará cuando se incorporen las unidades y sus datos.

## Publicación

GitHub Pages normalmente vuelve a publicar el sitio después de confirmar el commit. Revisá la pestaña **Actions** del repositorio si la actualización tarda o falla.
