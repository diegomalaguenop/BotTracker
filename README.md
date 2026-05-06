# BotTracker Mobile

Aplicativo movil desarrollado como propuesta minima viable para el monitoreo de procesos automatizados.

## Descripcion

BotTracker permite visualizar el estado de bots, scripts y procesos automatizados. Esta version inicial contempla pantallas navegables con datos simulados para representar el flujo principal de uso.

## Tecnologias utilizadas

- React Native
- Expo
- TypeScript
- GitHub

## Instalacion

```bash
npm install
```

## Ejecucion

```bash
npx expo start
```

## Pantallas implementadas

- Login
- Dashboard
- Lista de procesos
- Detalle de proceso
- Alertas
- Perfil

## Funcionalidades del MVP

- Navegacion entre pantallas.
- Visualizacion de procesos simulados.
- Consulta de alertas simuladas.
- Representacion visual de estados: correcto, en ejecucion y con error.

## Flujo de navegacion

El flujo de navegacion propuesto inicia en una pantalla de autenticacion, donde el usuario desarrollador accede al sistema. Luego ingresa al dashboard principal, donde puede visualizar un resumen de los procesos automatizados monitoreados. Desde esta pantalla puede acceder al listado de bots, revisar el detalle de cada ejecucion y consultar alertas recientes. Finalmente, dispone de una seccion de perfil o configuracion para administrar preferencias basicas de notificacion.

## Mockups incluidos en la app

- Login con correo, contrasena y boton de ingreso.
- Dashboard con bots activos, ejecuciones correctas, errores recientes y procesos en ejecucion.
- Lista de procesos con automatizaciones registradas.
- Detalle de proceso con estado, ultima ejecucion, duracion, responsable y mensaje.
- Alertas con errores, advertencias y eventos correctos recientes.
- Perfil/configuracion con usuario, rol, notificaciones, frecuencia de alertas y cierre de sesion.

## Integracion movil/web propuesta

La app movil se integrara con una futura plataforma web administrativa mediante una API REST. La plataforma web permitira configurar bots, usuarios y reportes, mientras que la app movil permitira recibir alertas y revisar fallos en tiempo real.

## Git

Comandos sugeridos para el primer commit:

```bash
git init
git add .
git commit -m "Primer commit: estructura inicial de BotTracker mobile"
git branch -M main
git remote add origin https://github.com/tuusuario/bottracker-mobile.git
git push -u origin main
```
