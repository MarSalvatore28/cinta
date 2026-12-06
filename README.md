# Cinta

Máquina de escribir en el navegador. Escribes la línea sobre el cabezal y, al pulsar Enter, queda impresa en el papel. Funciona en la computadora y en el celular, sin instalar nada y sin conexión.

## Funciones

- **Tres papeles:** rollo continuo, hoja por páginas y ficha de 12 líneas.
- **Tres modos:** *Máquina* (lo impreso queda), *Libre* (Retroceso con la línea vacía devuelve la línea anterior) y *Pura* (no se puede borrar nada).
- **Sonido sintetizado:** teclas, espacio, retorno de carro y campana al acercarte al final de la línea.
- **Tinta** negra, azul o roja, con variaciones de intensidad en cada letra.
- **Color de hoja:** marfil, blanco, sepia, kraft o carbón (hoja oscura con tinta clara, para escribir de noche).
- **Tamaño de letra:** pequeña, normal o grande.
- **Detalles:** aviso de «Guardado», Deshacer al arrancar una hoja, cursor quieto mientras escribes y el cabezal baja un poco en cada tecla.
- **Meta de palabras** con barra de progreso y aviso al cumplirla.
- **Sprints** de 5, 10, 15 o 25 minutos.
- **Ideas propias:** escribe tus frases para empezar (una por línea) y elige usar solo las tuyas; también trae 20 de base.
- **Modo enfoque**, solo el papel.
- **Ambiente según la hora:** noche con lámpara, amanecer rosado, día soleado sobre madera clara con sombras de plantas y atardecer naranja; la luz cae sobre el papel. También se fija a mano, o abriendo la app con `#dia`, `#atardecer`, `#noche` o `#auto` al final de la dirección.
- **Arrancar la hoja:** botón de arriba, Ctrl + Enter o deslizar hacia arriba desde el riel en el celular. La hoja se va rasgada al cajón y empieza una nueva.
- **Cajón** con todas tus hojas; se guardan solas en el navegador.
- **Exportar:** copiar texto o Markdown, descargar .txt o una imagen PNG de la hoja.

## Atajos

| Atajo | Acción |
|---|---|
| Enter | Imprimir la línea |
| Ctrl + S | Exportar |
| Ctrl + K | Ideas |
| Ctrl + Enter | Arrancar la hoja |
| Ctrl + / | Lista de atajos |
| Ctrl + . | Modo enfoque |
| Esc | Cerrar panel o salir del enfoque |

## Instalarla como app

Cinta es una app web instalable (PWA): funciona sin conexión y se instala desde el navegador.

| Dispositivo | Cómo instalarla |
|---|---|
| Android | En Chrome: menú ⋮ → «Instalar app», o el botón «Instalar» del cajón |
| iPhone y iPad | En Safari: Compartir → «Agregar a pantalla de inicio» |
| Windows y Mac | En Chrome o Edge: ícono de instalar en la barra de direcciones, o el botón del cajón |

Las hojas se guardan en cada dispositivo.

## Publicarla

Es un sitio estático, sin compilación. En Cloudflare Pages: conectar este repositorio, sin comando de compilación y con `/` como carpeta de salida. Cada push a `main` publica la versión nueva.

## Probarla en local

```bash
python -m http.server 5190
```

Y abrir http://127.0.0.1:5190/. El modo sin conexión necesita `localhost` o HTTPS.

## Créditos

Tipografías Courier Prime e IBM Plex Sans, con licencia SIL Open Font License 1.1 (ver `fonts/`).
