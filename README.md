# Sereno · Psicólogos en Costa Rica (demo)

Directorio para encontrar psicólogos en Costa Rica, con mapa, filtros, perfiles, reservas y un panel para profesionales.
**Es una demo:** todos los perfiles, opiniones y citas son ficticios (las fotos son retratos de referencia de randomuser.me), y los datos se guardan en el `localStorage` del navegador.

## Correr

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # genera dist/ (listo para Vercel o Netlify; vercel.json ya incluye el rewrite para el SPA)
```

## Qué incluye

| Ruta | Qué hace |
|---|---|
| `/` | Portada: buscador, mapa de todo el país, especialidades, destacados, preguntas frecuentes |
| `/buscar` | Lista con mapa (Leaflet + OpenStreetMap) y pines con foto. Tocá el mapa o arrastrá el punto azul para buscar en una zona, con radio de 5, 10, 25 o 50 km, o saltá a uno de 34 lugares del país. También tiene 10+ filtros, "Cerca de mí" y orden por distancia, precio, calificación o disponibilidad. Todo queda en la URL, así que la búsqueda se puede compartir |
| `/psicologo/:id` | Perfil: trayectoria (personas atendidas, procesos finalizados, sesiones), video de presentación (si el profesional lo cargó en `/panel`), bio, formación, talleres, tarifas, opiniones, mapa con enlaces a Waze y Google Maps, agenda, mensajes |
| `/test` | Test de 6 preguntas que recomienda profesionales con un % de coincidencia |
| `/mis-citas` · `/favoritos` | Citas del paciente (cancelar) y favoritos con tabla comparativa |
| `/panel` | Panel del profesional: agenda semanal, métricas, gráfico mensual, mensajes, perfil. Las citas que reservás como paciente aparecen aquí |
| `/profesionales` | Página de captación con planes y formulario de registro |
| `/eventos` | Talleres y grupos para el público, cursos y congresos para profesionales, con filtros e inscripción. Los talleres de cada profesional también salen en su perfil y en su panel |
| `/recursos` | Líneas de crisis, artículos, ejercicio de respiración guiado, glosario de enfoques |

## Conectar Supabase después

Toda la lectura de datos pasa por `src/lib/api.ts` y `src/lib/store.ts`. `supabase/schema.sql` trae un esquema sugerido (psicólogos, disponibilidad, citas, opiniones y favoritos, con RLS). Para conectarlo, reemplazá el contenido de esos dos archivos por consultas a `@supabase/supabase-js`.

> Antes de publicar: verificá los números de las líneas de crisis en `src/data/taxonomy.ts` (revisados por última vez en diciembre de 2026).
