# C&C Talleres el Manaba

Landing page desarrollada con `Vite + React` y preparada para despliegue en Netlify.

## Comandos

- Instalar dependencias: `npm install`
- Desarrollo local: `npm run dev`
- Build de produccion: `npm run build`

## Despliegue en Netlify

### Opcion 1: importar repositorio

1. Sube este proyecto a GitHub, GitLab o Bitbucket.
2. En Netlify, pulsa `Add new site` -> `Import an existing project`.
3. Conecta el repositorio.
4. Usa esta configuracion:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Despliega.

### Opcion 2: arrastrar carpeta compilada

1. Ejecuta `npm install`
2. Ejecuta `npm run build`
3. En Netlify, usa `Add new site` -> `Deploy manually`
4. Arrastra la carpeta `dist`

## Archivo de Netlify

El proyecto ya incluye [netlify.toml](C:/Users/Masacre/Desktop/web_manaba/netlify.toml) con la configuracion de build y publish.

## Estado

- Build validado correctamente
- Carpeta de salida: `dist`
- Lista para URL temporal
