# PoliLink

Aplicación instalable para la Escuela Politécnica Nacional. La PWA y la app Android comparten React, TypeScript, Vite y Tailwind. En Android, Capacitor empaqueta la interfaz en una WebView local con navegación atrás y respuesta háptica. El modo institucional usa Supabase.

[Abrir PoliLink](https://a-perfectstranger.github.io/PoliLink/) · [Entrar directamente en la demo](https://a-perfectstranger.github.io/PoliLink/?demo=1&quick=1) · [Compilaciones Android](https://github.com/A-PerfectStranger/PoliLink/actions/workflows/polilink.yml)

## Recorrido de demostración

La demo genera localmente 180 perfiles, 24 grupos y 17 conversaciones de partida. La información es sintética. No crea cuentas ni inserta registros en la comunidad EPN. Las respuestas y aprobaciones automáticas están limitadas a este modo.

1. En **Descubrir**, conecta con Daniela y envíale un saludo. Cambia a Estudio y filtra por materia o carrera.
2. En **Grupos**, busca **Club de integrales**. Puedes aceptar o rechazar tres solicitudes como organizador.
3. Solicita entrar a **Ruta al Pichincha**. Tras unos segundos, se habilitan la agenda y el chat grupal.
4. Abre **Agenda** para ver los planes. En **Perfil** puedes restablecer la demo. La primera carga de la PWA requiere conexión para almacenar la interfaz. La demo sigue funcionando sin red.

Los avatares usan [Avataaars de Pablo Stanley](https://avataaars.com/) mediante [DiceBear](https://www.dicebear.com/).

## Distribución

Cada push a `main` ejecuta [GitHub Actions](.github/workflows/polilink.yml). La web pasa por las pruebas de base de datos y navegador antes del despliegue bajo `/PoliLink/`. Pages necesita **Settings → Pages → Source → GitHub Actions**. El APK de prueba se descarga desde **Actions → PoliLink → ejecución → Artifacts → PoliLink-debug**. Una compilación de depuración puede tener una firma diferente en cada ejecución. Para actualizaciones públicas se requiere firma de lanzamiento estable.

Sin las variables públicas de Supabase, los artefactos ofrecen únicamente la demo. Para habilitar el acceso real en compilaciones futuras, define ambas variables descritas abajo en **Settings → Secrets and variables → Actions → Variables**. En Pages autoriza la redirección con la ruta completa, incluida `/PoliLink/`. Para Android usa la plantilla con código de un solo uso y escríbelo dentro de la app, ya que los enlaces de correo pueden abrirse en el navegador externo.

Para compilar localmente Android usa JDK 21, SDK 35, Build Tools 34 y la variable `ANDROID_HOME`. Ejecuta `npm ci` y `npm run android:build` en macOS o Linux. El resultado está en `android/app/build/outputs/apk/debug/app-debug.apk`. También puedes ejecutar `npm run android:sync` y abrir el proyecto con `npx cap open android`.

## Ejecutar

Con Node.js 22.12 o superior y npm, instala las dependencias y arranca el servidor.

```sh
npm ci
npm run dev -- --port 3000
```

Abre [la demo](http://localhost:3000/?demo=1), pulsa **Ingresar a la demo**, elige **Usar correo de ejemplo** y usa el código **482915**. Completa el perfil. Conecta con Daniela para probar la coincidencia mutua y abre el chat. La demo usa datos ficticios y almacenamiento local. **Perfil → Salir y borrar demo** restablece el recorrido. No introduzcas información personal en esta modalidad.

## Conectar Supabase

1. Copia `.env.example` en `.env.local` y define `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` desde la configuración del proyecto. Reinicia Vite. Solo estas dos variables públicas son necesarias. Nunca incluyas la contraseña de PostgreSQL ni claves de servidor en variables VITE.
2. Para una base nueva, aplica la [migración](supabase/migrations/20261228124708_polilink.sql) desde el editor SQL de Supabase o mediante `supabase db push` con el proyecto enlazado. El proyecto original ya recibió esta migración.
3. En **Authentication → URL Configuration** registra el origen con la barra final, por ejemplo `http://localhost:3000/`, en las redirecciones permitidas. Configura **Site URL** para el despliegue definitivo.
4. En **Authentication → Providers → Email**, habilita el correo y la confirmación. La aplicación usa `signInWithOtp`. Los enlaces de acceso predeterminados funcionan con la redirección anterior. Para usar el código del diseño incluye `{{ .Token }}` en las plantillas de acceso y confirmación. La pantalla admite de 6 a 10 dígitos. Configura SMTP para entregar mensajes a estudiantes ajenos al equipo del proyecto y revisa los límites de envío.
5. Entra por la [ruta principal](http://localhost:3000/). Verifica el flujo de correo con una cuenta institucional autorizada. La interfaz valida el dominio y RLS vuelve a comprobar el correo confirmado en `auth.users`. El proveedor Auth podría crear cuentas externas si se invoca directamente, pero esas cuentas carecen de acceso a los datos de la aplicación.

## Alcance

- **Descubrir** permite elegir amistad o estudio, filtrar, deslizar o usar las flechas. Las solicitudes individuales son privadas. La coincidencia mutua habilita el chat.
- **Grupos** permite crear actividades con cupo, solicitar o aprobar ingresos, salir y eliminar grupos propios. El mapa del campus es una ilustración orientativa.
- **Agenda** cubre los próximos siete días en hora de Quito. Los recordatorios funcionan con la app abierta.
- **Chats** muestra los últimos 500 mensajes visibles en total. Sincroniza cada cinco segundos en Chats y cada treinta en el resto de la app. El historial no tiene paginación en este MVP.
- **Perfil** permite editar datos y foto, configurar visibilidad y avisos locales, bloquear y desbloquear. Reportar registra el motivo y bloquea. Los reportes quedan restringidos para revisión administrativa en Supabase. Las conexiones personales se mantienen privadas.

La demo no escribe en Supabase. Los perfiles reales empiezan sin datos de muestra. Antes de ampliar el piloto conviene paginar el directorio, trasladar las fotos comprimidas a almacenamiento privado y revisar los avisos de seguridad del proyecto.

## Validar y compilar

```sh
npm test
npx playwright install chromium
npm run e2e
npm run build
```

La prueba de PostgreSQL usa PGlite y roles de prueba en memoria. Playwright compila la aplicación y usa el puerto 4175. Si ya hay un Chromium del sistema, especifica su ruta con `CHROMIUM_PATH`. La prueba del formulario real requiere las dos variables de entorno y no envía correos. Vite genera los archivos estáticos en `dist/`.
