# Claude Wrapped en español

Tu año con Claude, contado como el Wrapped de Spotify. Escribes `/claude-wrapped` en Claude Code y convierte el historial que ya tienes en tu ordenador en una historia con música: tus horas, tu modelo favorito, tus skills más usadas, tu día más grande y tu personalidad de Claude, con una tarjeta final para compartir.

Es la versión navideña de [Berto Project](https://bertoproject.com), la que sale en el día 5 del December Grind.

| | | | |
|:---:|:---:|:---:|:---:|
| <img src="docs/portada.jpg" width="180" alt="Portada"> | <img src="docs/dias.jpg" width="180" alt="Días activos"> | <img src="docs/horas.jpg" width="180" alt="Horas con Claude"> | <img src="docs/modelo.jpg" width="180" alt="Modelo favorito"> |
| <img src="docs/skills.jpg" width="180" alt="Skills más usadas"> | <img src="docs/reloj.jpg" width="180" alt="Reloj de Claude"> | <img src="docs/personalidad.jpg" width="180" alt="Personalidad de Claude"> | <img src="docs/tarjeta.jpg" width="180" alt="Tarjeta para compartir"> |

Las capturas usan datos inventados. En el tuyo saldrán tus números.

## Qué necesitas

- Un ordenador (Mac, Windows o Linux). Desde el móvil no funciona.
- [Claude Code](https://claude.com/claude-code), y haberlo usado algún día.
- [Node](https://nodejs.org) 18 o superior.

## Instalarlo

Abre Claude Code y pega esto:

```
Instala la skill de https://github.com/BertoProjectt/claude-wrapped en mi carpeta ~/.claude/skills/claude-wrapped
```

<details>
<summary>Prefiero hacerlo a mano</summary>

Mac o Linux:

```bash
git clone https://github.com/BertoProjectt/claude-wrapped ~/.claude/skills/claude-wrapped
```

Windows (PowerShell):

```powershell
git clone https://github.com/BertoProjectt/claude-wrapped "$env:USERPROFILE\.claude\skills\claude-wrapped"
```

</details>

## Usarlo

Abre un chat nuevo en Claude Code y escribe:

```
/claude-wrapped
```

Se abre solo en el navegador. Activa el sonido y ve tocando para avanzar. Al final eliges un color y guardas tu tarjeta.

También funciona sin pasar por Claude:

```bash
node ~/.claude/skills/claude-wrapped/scripts/wrapped.mjs
```

| Opción | Para qué sirve |
|---|---|
| `--name Alex` | Cambiar el nombre que aparece |
| `--gender f` | Textos en femenino («La Forjadora» en vez de «El Forjador») |
| `--chat <archivo>` | Añadir tus chats de la app de Claude |
| `--year 2025` | Hacer el de otro año |
| `--lang en` | Ponerlo en inglés |
| `--out <carpeta>` | Guardarlo en otro sitio |
| `--no-open` | No abrir el navegador al terminar |

El resultado se guarda en `~/claude-wrapped/`, en un único archivo HTML que puedes volver a abrir cuando quieras.

## Añadir los chats de la app de Claude

Tu historial de Claude Code está en tu ordenador, pero los chats de la app están en claude.ai. Para sumarlos:

1. En claude.ai, desde el ordenador, entra en Ajustes > Privacidad y pulsa «Exportar datos».
2. Te llegará un correo con el enlace de descarga. Caduca a las 24 horas.
3. Si hay varios archivos, descarga el de las conversaciones (por ejemplo, `conversations-000.zip`). No hace falta descomprimirlo.
4. Escribe `/claude-wrapped` y dile a Claude dónde está el archivo.

## Privacidad

Todo se hace en tu ordenador y no se sube nada. La historia enseña tu primer prompt del año, los nombres de tus carpetas y el título de tu chat más largo, así que revísala antes de grabarla. La tarjeta final no incluye nada de eso y puedes publicarla tranquilamente.

## Si sale con pocos días

Claude Code borra por defecto las sesiones de más de 30 días. Para tener el año entero la próxima vez, añade esto a `~/.claude/settings.json`:

```json
{ "cleanupPeriodDays": 400 }
```

## Créditos y licencia

Basado en [claude-wrapped](https://github.com/nateherkai/claude-wrapped), de Nate Herk, con licencia MIT. Traducción y diseño navideño de Berto Project.

Los logos de AIS (AI Automation Society) y del December Grind no están cubiertos por la licencia. Las fuentes Anton y Montserrat usan la SIL Open Font License. Es un proyecto de fans, sin relación con Anthropic ni con Spotify.
