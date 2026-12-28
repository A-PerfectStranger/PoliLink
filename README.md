<p align="center">
  <img src="./public/icon-192.png" width="80" alt="PoliLink">
</p>

<h1 align="center">PoliLink</h1>

<p align="center">
  Encuentra compañeros de la Escuela Politécnica Nacional, organiza grupos de estudio y descubre planes en el campus.
</p>

<p align="center">
  <a href="https://a-perfectstranger.github.io/PoliLink/?demo=1&amp;quick=1"><strong>Explorar la demo</strong></a> ·
  <a href="https://a-perfectstranger.github.io/PoliLink/">Instalar la PWA</a> ·
  <a href="https://github.com/A-PerfectStranger/PoliLink/releases/latest">Última versión</a>
</p>

<p align="center">
  <a href="https://github.com/A-PerfectStranger/PoliLink/actions/workflows/polilink.yml"><img src="https://github.com/A-PerfectStranger/PoliLink/actions/workflows/polilink.yml/badge.svg?branch=main" alt="Estado de GitHub Actions"></a>
  <a href="https://github.com/A-PerfectStranger/PoliLink/releases"><img src="https://img.shields.io/github/v/release/A-PerfectStranger/PoliLink?color=0B2A5B&amp;label=versi%C3%B3n" alt="Versión publicada"></a>
  <img src="https://img.shields.io/badge/Android-6.0%2B-167658" alt="Android 6.0 o superior">
  <img src="https://img.shields.io/badge/PWA-instalable-0B2A5B" alt="PWA instalable">
</p>

## Prueba PoliLink en dos minutos

La [demo sin registro](https://a-perfectstranger.github.io/PoliLink/?demo=1&quick=1) comienza con **180 perfiles ficticios, 24 grupos y 17 conversaciones**. Las respuestas y aprobaciones se simulan en tu dispositivo. Puedes explorarla sin correo institucional y sin escribir datos en Supabase.

| Pantalla | Qué probar |
| --- | --- |
| **Descubrir** | Conecta con Daniela Guamán para ver una coincidencia mutua. Cambia a **Estudio** y filtra por carrera, materia o disponibilidad. |
| **Chats** | Envía un saludo a Daniela y espera su respuesta. También puedes buscar conversaciones por nombre. |
| **Grupos** | Busca **Club de integrales** para gestionar tres solicitudes. Luego pide unirte a **Ruta al Pichincha**. |
| **Agenda** | Tras la aprobación, comprueba cuándo y dónde se reúne el grupo. La agenda cubre siete días en hora de Quito. |
| **Perfil** | Edita tus intereses, prueba el modo oscuro y ajusta la visibilidad de tu horario. Para reiniciar, selecciona **Salir y borrar demo**. |

Para probar también el registro, abre el [recorrido paso a paso](https://a-perfectstranger.github.io/PoliLink/?demo=1), elige **Usar correo de ejemplo** y escribe `482915`. Este código solo funciona en la demo. Si ya tienes una sesión de prueba, restablécela primero desde **Perfil**.

## Instalación

**Web y PWA.** Abre [PoliLink](https://a-perfectstranger.github.io/PoliLink/) y pulsa **Instalar app**. En iPhone, usa **Compartir → Añadir a pantalla de inicio** desde Safari. Tras la primera carga con conexión, la demo funciona sin red.

**Android.** La aplicación se ha probado en un dispositivo Android. Consulta [Releases](https://github.com/A-PerfectStranger/PoliLink/releases) para ver las descargas de cada versión. También puedes iniciar sesión en GitHub, abrir una [ejecución correcta de Actions](https://github.com/A-PerfectStranger/PoliLink/actions/workflows/polilink.yml) y descargar **Artifacts → PoliLink-debug**. Descomprime el ZIP e instala `app-debug.apk`.

Las compilaciones de prueba usan firmas de depuración que pueden variar entre ejecuciones. Si Android exige desinstalar una compilación anterior, ten en cuenta que se borrarán los datos locales de esa instalación.

## Desarrollo local

La web y Android comparten una interfaz en **React, TypeScript, Vite y Tailwind CSS**. Capacitor la ejecuta en una WebView local e integra el botón Atrás y la respuesta háptica. El modo institucional usa Supabase Auth y PostgreSQL con seguridad por fila (RLS).

Con Node.js 22.12 o superior y npm, ejecuta lo siguiente.

```sh
git clone https://github.com/A-PerfectStranger/PoliLink.git
cd PoliLink
npm ci
npm run dev -- --port 3000
```

Abre [la demo local](http://localhost:3000/?demo=1&quick=1). No necesitas credenciales para probarla.

<details>
<summary><strong>Configurar el modo institucional con Supabase</strong></summary>

1. Copia [`.env.example`](.env.example) a `.env.local`. Define `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` y reinicia Vite. Las variables `VITE_*` llegan al navegador. Nunca incluyas contraseñas ni claves de servidor.
2. Para una base nueva, aplica la [migración inicial](supabase/migrations/20261228124708_polilink.sql) desde el editor SQL o mediante `supabase db push` con el proyecto enlazado.
3. En **Authentication → URL Configuration**, configura **Site URL** y permite las redirecciones a `http://localhost:3000/` y a la URL de tu despliegue, incluida la ruta `/PoliLink/` si usas GitHub Pages.
4. Habilita el acceso por correo y su confirmación. Para Android, incluye `{{ .Token }}` en las plantillas de acceso y confirmación. Así se puede escribir el código dentro de la aplicación aunque el enlace se abra en otro navegador. Configura SMTP para enviar mensajes a estudiantes ajenos al equipo del proyecto.
5. Abre la [ruta principal](http://localhost:3000/) con una cuenta autorizada. La aplicación usa `signInWithOtp` y RLS comprueba el correo confirmado `@epn.edu.ec` en `auth.users`. Crear una cuenta externa directamente en Auth no concede acceso a los datos.

Los votos de conexión son privados. Solo las coincidencias mutuas habilitan un chat directo. Los reportes se reservan para revisión administrativa. Los perfiles reales empiezan sin datos de muestra.

</details>

<details>
<summary><strong>Compilar Android</strong></summary>

Usa JDK 21, Android SDK 35, Build Tools 34 y configura `ANDROID_HOME`. En macOS o Linux, ejecuta `npm run android:build`. El APK se genera en `android/app/build/outputs/apk/debug/app-debug.apk`.

También puedes ejecutar `npm run android:sync` y abrir el proyecto con `npx cap open android`. Para distribuir actualizaciones de producción se necesita una firma de lanzamiento estable.

</details>

<details>
<summary><strong>Ejecutar las pruebas y desplegar</strong></summary>

```sh
npm test
npx playwright install chromium
npm run e2e
npm run build
```

PGlite ejecuta las pruebas de PostgreSQL en memoria. Playwright usa el puerto 4175 y admite un navegador local mediante `CHROMIUM_PATH`. La prueba del formulario institucional requiere las dos variables de entorno y no envía correos.

[GitHub Actions](.github/workflows/polilink.yml) prueba la web, publica `dist/` en GitHub Pages y genera el APK. En **Settings → Pages → Source**, selecciona **GitHub Actions**. Para habilitar Supabase en futuras compilaciones, define ambas variables públicas en **Settings → Secrets and variables → Actions → Variables**. Sin ellas se publica la demo.

</details>

## Alcance del MVP

- Los recordatorios funcionan con la aplicación abierta. El mapa del campus es una ilustración orientativa.
- En el modo institucional se cargan los últimos 500 mensajes visibles en total. La sincronización ocurre cada cinco segundos en Chats y cada treinta en las demás pantallas.
- Antes de ampliar el piloto conviene paginar el directorio y los mensajes, trasladar las fotos a almacenamiento privado y revisar los avisos de seguridad de Supabase.

Los avatares de la demo usan [Avataaars de Pablo Stanley](https://avataaars.com/) mediante [DiceBear](https://www.dicebear.com/).
