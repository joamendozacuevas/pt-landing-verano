# Valores leídos de Figma · Landing «Verano protegido»

Archivo: `docs/Valores_Figma.md`. Fuente: panel de propiedades del archivo original «Prueba técnica Joaquín Mendoza», frame Desktop, el 18-12-2026. Cada valor se leyó en Figma; no hay estimaciones. Lo que no pude leer está en la sección «Pendiente».

## Fuentes
- **Poppins**: pesos **400** (párrafo del hero), 500, 600 y 700 (títulos, botones, etiquetas, precios).
- **Open Sans**: peso 400 (texto de párrafo, nombres de producto, FAQ).
- Ambas están en Google Fonts. Descargarlas a `assets/fonts/` y cargarlas con `@font-face` (sin enlaces a terceros en tiempo de ejecución).

## Medidas generales
- Ancho 1440; contenedor de contenido 1200 con márgenes de 120.
- Barra de anuncio: alto 40.
- Header: alto 91, padding horizontal 64.

## Barra de anuncio (`Toast`, 5:2830)
- Fondo `#2774D3`. Sombra `0 4px 8px #000000 4%`.
- Padding y gap usan variables de Figma (`dimension/padding/sm`, `font/height/lg`, `dimension/gap/lg`) cuyo valor no pude leer.

## Header (9:7533)
- Fondo `#FFFFFF` (`color/surface/normal`). Sombra `0 2px 6px #000000 4%`.
- Link de menú: Poppins 500, 14px, interlineado 100%, `#4B5652`.
- Texto del tag «Verano protegido»: Poppins 600, 16px, interlineado 100%, `#00594D`.

## Hero
- Contenedor exterior (4:90): fondo `#FFF9E6`, padding superior 120 e inferior 56.
- Banner interior (4:93): 1200 × 440, radio 24, degradado lineal con `#F8DCC8` y `#7F91E8` (Figma lista las paradas como `#F8DCC8, #7F91E8, #7F91E8, #F8DCC8`; ángulo sin leer).
- Badge «Temporada de verano» (4:142): píldora, radio 999, padding 6 / 14 / 6 / 10, gap 8, fondo `#FDC602`. Texto Poppins 600, 13px, interlineado 18px, `#4A3B00`.
- H1 (4:155): Poppins 700, 48px, interlineado 56px, espaciado -0,48px, `#FFFFFF`.
- Párrafo (4:158): Poppins 400, 18px, interlineado 28px, `#FFFFFF`.
- Botón primario (4:160): alto 48, radio 8, padding horizontal 28, gap 8, fondo `#FFFFFF`. Texto Poppins 600, 16px, interlineado 100%, `#009739`.
- Botón secundario (4:162): alto 48, radio 8, borde 1px `#FFFFFF`, padding horizontal 28, gap 8, sin relleno.
- Nota de validez (4:166): Open Sans 400, 12px, interlineado 16px, `#FFFFFF`.
- Sello «Hasta 30% DCTO» (4:134): círculo de 124 × 124 (radio 62), fondo `#FF2E2E`, borde 4px `#FFFFFF`, rotación 8°, sombra `0 8px 20px #03363A 25%`. Los 140 px del inventario son el recuadro rotado.

## Vitrina
- Título (9:7673): Poppins 700, 30px, interlineado 38px, centrado, `#102B26`.
- Subtítulo (9:7675): Open Sans 400, 16px, interlineado 24px, centrado, `#4B5652`.

### Tabs (alto 44, radio 999, borde 1px, padding horizontal 20, gap 8)
| Estado | Fondo | Borde | Texto | Contador |
|---|---|---|---|---|
| Activo | `#00594D` | `#00594D` | `#FFFFFF` | fondo `#FFFFFF` al 20% |
| Inactivo | `#FFFFFF` | `#C9D1CE` | `#4B5652` | fondo `#EEF2F0` |
- Texto del tab: Poppins 500, 15px, interlineado 100%.
- Contador: mínimo 24 × 20, radio 10, padding horizontal 6.

### Card (282 × 440)
- Fondo `#FFFFFF`, borde 1px `#E1E6E4`, radio 12, sombra `0 2px 10px #102B26 7%`.
- Contenido de 280 de ancho dentro del borde.
- Etiqueta «Oferta»: alto 28, fondo `#78D64B`. Texto Poppins 700, 13px, interlineado 28px, centrado, `#0B4D1E`.
- Área de imagen: 248 × 176 (proporción 31:22), radio 10, fondo `#FFFFFF`, 8px de margen superior y 16px a los lados.
- Badge «Agotado»: radio 6, padding 3 / 8, fondo `#4B5652`. Texto Poppins 600, 11px, interlineado 16px, `#FFFFFF`.
- Marca: Poppins 600, 11px, interlineado 16px, espaciado 0,66px, mayúsculas, `#7A8580`.
- Nombre: Open Sans 400, 14px, interlineado 20px, `#1C2B28`.
- «Despacho» y «Retiro»: Open Sans 400, 12px, interlineado 16px, `#4B5652`; íconos `#009739`.
- Precio lista: Open Sans 400, 13px, interlineado 18px, tachado, `#8E9794`.
- Precio: Poppins 700, 22px, interlineado 30px, `#00594D`.
- Badge de descuento: radio 6, padding 1 / 7, fondo `#E4002B`. Texto Poppins 700, 12px, interlineado 18px, `#FFFFFF`.
- Botón «Agregar»: 248 × 40, radio 8, gap 8, fondo `#009739`. Texto Poppins 600, 15px, interlineado 100%, `#FFFFFF`.
- **Card agotada**: precio `#8E9794`, badge de descuento `#B8C0BD`, botón «Sin stock» con fondo `#E6EAE8` (248 × 40, radio 8).
- Botón «Ver más productos» (9:8015): 230 × 48, radio 8, borde 1px `#009739`, fondo `#FFFFFF`, padding horizontal 28, gap 8.

## Quiz
- «Test de 1 minuto»: Poppins 600, 13px, interlineado 18px, espaciado 1,04px, mayúsculas, `#FDC602`.
- Título: Poppins 700, 38px, interlineado 46px, `#FFFFFF`.
- Párrafo: Open Sans 400, 17px, interlineado 27px, `#FFFFFF`.
- Tarjeta de preguntas (4:857): fondo `#FFFFFF`, radio 20, padding 40, sombra `0 24px 48px #000000 22%`.
- Opción (4:866): radio 14, borde 1px `#C9D1CE`, padding 18, gap 14, fondo `#FFFFFF`. Título Poppins 600, 16px, interlineado 22px, `#1C2B28`.

## FAQ
- Título: Poppins 700, 30px, interlineado 38px, centrado, `#063B34`.
- Cabecera de pregunta: alto 64, padding horizontal 24, contenido con `space-between`.
- Pregunta: Poppins 600, 16px, interlineado 100%, `#1C2B28`.
- Respuesta: Open Sans 400, 15px, interlineado 24px, `#4B5652`.

## Footer
- Alto 50. Sin más valores leídos.

## Correcciones y datos añadidos (18-12-2026, 16:15)

### Estructura vertical de la card (suma exacta 440)
Dentro del borde de 1px (contenido de 280 × 438):
| Bloque | Alto | Detalle |
|---|---|---|
| Etiqueta «Oferta» | 28 | siempre reservada |
| Bloque de imagen | 184 | padding 8px 16px 0; imagen de 248 × 176 |
| Padding superior del contenido | 12 | |
| Marca | 16 | |
| Nombre | 44 | texto con 4px arriba; 2 líneas de 20px = 40 |
| Fila despacho/retiro | 34 | texto de 16px con 10px arriba y 8px abajo; gap de 14px entre «Despacho» y «Retiro» (90px es de inicio a inicio) |
| Precio lista | 18 | siempre reservado, con o sin descuento |
| Fila precio + badge | 46 | precio (30px) a 2px del borde superior; badge a 7px |
| Botón | 40 | |
| Padding inferior | 16 | |
Suma: 1 + 28 + 184 + 12 + 16 + 44 + 34 + 18 + 46 + 40 + 16 + 1 = 440. Padding horizontal del contenido: 16.

### Badge «Agotado»
- Va **dentro del área de imagen** (248 × 176), con `position: absolute; top: 8px; left: 8px`. El área de imagen debe ser `position: relative`.

### Degradado `#F8DCC8 → #7F91E8`
- Aparece en **dos lugares**: el banner interior del hero (4:93, radio 24) y la sección completa del quiz (4:802, 1440 × 649). Ángulo sin leer en ambos.

### Fondos y paddings de sección
| Sección | Fondo | Padding |
|---|---|---|
| Hero (exterior) | `#FFF9E6` | arriba 120, abajo 56 |
| Vitrina | sin relleno (blanco de página) | arriba 56, abajo 72 |
| Marcas | sin relleno | 48 / 48 / 60 / 48, gap 23 |
| Banner Skin Analyzer («Virales») | `#FFF9E6` | 16 / 48 / 16 / 48, gap 10 |
| Quiz | degradado (ver arriba) | por leer |
| FAQ | `#FFF9E6` | arriba 80, abajo 80 |

## Pendiente (no pude leerlo)
- Estados de la hoja de estados: hover, foco y deshabilitado de botones, tabs y acordeón; estilo del foco; opacidad de la imagen agotada.
- Colores del footer y fondo de página (el de la vitrina y las marcas aparece sin relleno).
- Tarjetas de marca (fondo, radio) y chips del quiz.
- Texto de la barra de anuncio, del sello, del botón secundario del hero, de «Sin stock» y de «Ver más productos».
- Ángulo del degradado del hero y del quiz.
- Valores de las variables `dimension/*` y `font/height/lg`.
- Colores de «Volver» y «Siguiente» del quiz en cada estado.

## Estados (leídos de la «Hoja de estados»)

### Tabs (alto 44, radio 999, borde 1, padding-x 20, gap 8)
| Estado | Fondo | Borde | Texto | Extra |
|---|---|---|---|---|
| Default | `#FFFFFF` | `#C9D1CE` | `#4B5652` | |
| Hover | `#E9F6F0` | `#009739` | `#009739` | contador sigue en default |
| Activo | `#00594D` | `#00594D` | `#FFFFFF` | contador fondo `#FFFFFF` 20 % |
| Foco | `#FFFFFF` | `#C9D1CE` | `#4B5652` | anillo de foco (ver abajo) |

**Contador:** mín. 24×20, radio 10, padding-x 6, Poppins 600 12/20, centrado. Default y hover: fondo `#EEF2F0`, texto `#7A8580`. Activo: fondo `#FFFFFF` 20 %, texto `#FFFFFF`.

### Anillo de foco (tabs y botones)
Dos sombras sin desenfoque: `0 0 0 2px #FFFFFF` (separación) y `0 0 0 4px #063B34` (anillo). En CSS: `outline: 2px solid #063B34; outline-offset: 2px;` (el borde y el fondo del elemento no cambian).

### Botón primario «Agregar al carro» (alto 48, radio 8, padding-x 28, gap 8)
| Estado | Fondo | Texto |
|---|---|---|
| Default | `#009739` | `#FFFFFF` |
| Hover | `#00702B` | `#FFFFFF` |
| Foco | `#009739` + anillo | `#FFFFFF` |
| Deshabilitado | `#E6EAE8` | `#8E9794` |

En la hoja el texto mide 16 px; en las cards del Desktop mide 15 px (se mantiene lo de las cards).

### Botón secundario «Ver más productos» (alto 48, radio 8, borde 1, padding-x 28, gap 8)
Texto Poppins 600 **15px** (lh 100 %).
| Estado | Fondo | Borde | Texto |
|---|---|---|---|
| Default | `#FFFFFF` | `#009739` | `#009739` |
| Hover | `#E9F6F0` | `#009739` | `#009739` |
| Foco | `#FFFFFF` + anillo | `#009739` | `#009739` |
| Deshabilitado | (por confirmar) | (por confirmar) | `#A9B2AF` |

### Card de producto
- Hover: borde `#009739` (1px), sombra `0 10px 24px #102B26` al 14 %. Default: borde `#E1E6E4`, sombra `0 2px 10px #102B26` al 7 %.
- Agotado: imagen con opacidad 45 %; «Sin stock» texto Poppins 600 15 `#7A8580`, fondo `#E6EAE8`.
- Badge «Nuevo»: fondo `#00594D`, texto `#FFFFFF` Poppins 600 11/16, padding 3/8, radio 6 (52×22). Posición: igual que «Agotado» (arriba 8, izquierda 8 sobre el área de imagen).

### Header compacto (sticky)
Alto 56, padding-x 24, space-between, fondo `#FFFFFF`, sombra `0 6px 16px #102B26` al 12 %. Header inicial: sombra `0 2px 6px #000` al 4 % (variable `shadow/base`, fondo variable `color/surface/normal`).

### Otros
- Fondo de página (frame Desktop): `#FFFFFF`.

### Sigue sin leer
Ángulo de los degradados (hero y quiz), variables del Toast (`dimension/gap/lg`, `dimension/padding/sm`, `font/height/lg`), color de texto de la barra de anuncio, texto del botón secundario del hero y hover de los botones «claro» y «outline claro» del hero (la hoja de estados no los define).

## Productos de la vitrina (frame Desktop, leídos de Figma)

La grilla de Figma tiene **1 fila × 4 columnas (gap 24), 4 cards en total**. Esas son las únicas cards diseñadas en Desktop. Los contadores de las tabs dicen Todos 12, Rostro 5, Cuerpo 3, Niños 2, Deportistas 2, pero Figma no dibuja esas otras cards ni dice qué card va en qué tab. No inventar productos.

| # | Marca | Nombre | Precio | Precio de lista | Descuento | Estado | Cinta «Oferta» | Despacho / Retiro | Botón |
|---|---|---|---|---|---|---|---|---|---|
| 1 | NIVEA | Protector Solar Facial UV Stick 15g | $9.990 | $14.990 | −33 % | **Agotado**: badge «Agotado», imagen atenuada, precio y badge en gris | sí | sí / sí | «Sin stock» (deshabilitado) |
| 2 | BANANA BOAT | Pack Protector Solar en Spray Aqua Sport + Aqua Kids | $15.990 | no tiene | no tiene | disponible | no (se reserva el espacio de 28px, sin texto) | sí / sí | «Agregar» |
| 3 | ISDIN | Post Solar After Sun Spray | $10.990 | $15.890 | −30 % | disponible | sí | sí / sí | «Agregar» |
| 4 | EUCERIN | Protector Solar Pigment Control FPS 50+ 50ml | $17.283 | $24.690 | −30 % | disponible | sí | sí / sí | «Agregar» |

Descuento comprobado con `Math.floor(((lista − precio) * 100) / lista)`: 33, 30 y 30.
Ninguna de las 4 cards del Desktop lleva badge «Nuevo» (solo aparece en una variante de la Hoja de estados).
En las cards el botón dice «Agregar» (la Hoja de estados dice «Agregar al carro»; en la card se mantiene «Agregar»).

### Pendiente de decidir (no está en Figma)
- Qué tab contiene cada card. Lo único visible es que las 4 están en «Todos».
- Qué hace «Ver más productos» y el carrusel, si ninguna tab tiene más de 4 cards.

## Separaciones de la vitrina (leídas de Figma; se ignoran los recuadros magenta «Zona abierta», que son anotaciones y no van)

Todo dentro de un contenedor de 1200px de ancho:

| Tramo | Valor |
|---|---|
| Título → subtítulo | 8px (bloque de 70px = título 38 + 8 + subtítulo 24) |
| Subtítulo → tabs | 40px |
| Tabs (alto 44) | gap entre tabs 12px; fila centrada |
| Tabs → grilla de cards | 32px |
| Grilla | 4 columnas, gap de columnas 24px, gap de filas 24px (para las filas que se despliegan en «Ver más») |
| Grilla → botón «Ver más productos» | 36px; botón centrado |

Alturas de referencia: bloque título/subtítulo 70, fila de tabs 84 (40 + 44), grilla con su margen 472 (32 + 440), fila del botón 84 (36 + 48).