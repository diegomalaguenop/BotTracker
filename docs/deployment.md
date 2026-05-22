# Guia de Despliegue - BotTracker Mobile

**Proyecto:** BotTracker
**Version:** 1.0.0
**Tipo de despliegue:** Local con Expo Go
**Asignatura:** APTC106 - Semana 11 Sumativa 4

---

## Descripcion

BotTracker es una aplicacion React Native ejecutada con Expo. En esta version MVP no existe despliegue en tiendas de aplicaciones (App Store / Play Store). El metodo de distribucion es a traves de **Expo Go**, una aplicacion oficial de Expo que permite ejecutar proyectos directamente en dispositivos fisicos sin necesidad de compilacion nativa ni instalacion de APK.

Este documento describe el proceso completo para ejecutar y validar la aplicacion en un entorno local.

---

## Requisitos del Entorno

| Requisito | Detalle |
|---|---|
| Node.js | Version 18 LTS o 20 LTS recomendada |
| npm | Incluido con Node.js (v9 o superior) |
| Expo CLI | Se invoca con `npx`, no requiere instalacion global |
| Expo Go | Aplicacion instalada en el dispositivo movil |
| Red Wi-Fi | El dispositivo y el computador deben estar en la misma red |
| Sistema operativo | Windows, macOS o Linux |

---

## Comandos de Instalacion y Ejecucion

### Paso 1: Instalar dependencias

```bash
npm install
```

Descarga todos los paquetes definidos en `package.json` hacia la carpeta `node_modules/`. Solo es necesario ejecutarlo una vez por entorno o despues de clonar el repositorio.

### Paso 2: Iniciar el servidor de desarrollo

```bash
npx expo start
```

Este comando realiza lo siguiente:
- Inicia el Metro Bundler (compilador de JavaScript para React Native)
- Muestra un codigo QR en la terminal
- Abre una interfaz web en `http://localhost:8081` con opciones adicionales

La terminal mostrara una salida similar a esta:

```
Starting project at /ruta/al/proyecto
Starting Metro Bundler
Metro waiting on exp://...
  › Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
  › Press a │ open Android
  › Press i │ open iOS simulator
  › Press w │ open web
```

### Alternativas de ejecucion

```bash
# Solo Android (requiere emulador de Android Studio o dispositivo con ADB)
npx expo start --android

# Solo iOS (requiere Mac con Xcode instalado)
npx expo start --ios

# Version web en navegador
npx expo start --web

# Modo tunel (para redes con restricciones)
npx expo start --tunnel
```

---

## Como Probar con Expo Go

### Android

1. Abrir **Google Play Store** en el dispositivo
2. Buscar e instalar **Expo Go**
3. Ejecutar `npx expo start` en el computador
4. Abrir Expo Go en el dispositivo
5. Tocar **"Scan QR code"**
6. Apuntar la camara al QR que aparece en la terminal

### iOS

1. Abrir **App Store** en el dispositivo
2. Buscar e instalar **Expo Go**
3. Ejecutar `npx expo start` en el computador
4. Abrir la **camara nativa** del iPhone o iPad
5. Apuntar al QR de la terminal
6. Tocar la notificacion emergente que aparece en pantalla

### Tiempo de carga

- Primera carga: 15-45 segundos (descarga el bundle completo)
- Cargas siguientes: 2-5 segundos (bundle cacheado)
- Recarga rapida: presionar `r` en la terminal o sacudir el dispositivo y elegir "Reload"

---

## Credenciales de Demo

Una vez abierta la aplicacion, ingresar con:

| Campo | Valor |
|---|---|
| Correo | `desarrollador@empresa.cl` |
| Contrasena | `demo1234` |

Con datos incorrectos aparece un mensaje de error rojo debajo del campo de contrasena.

---

## Pantallas a Validar

| Pantalla | Archivo fuente | Comportamiento esperado |
|---|---|---|
| Login | `src/screens/LoginScreen.tsx` | Acepta credenciales demo, rechaza datos incorrectos |
| Dashboard | `src/screens/DashboardScreen.tsx` | Muestra 4 metricas y 2 botones de navegacion |
| Lista de procesos | `src/screens/ProcessListScreen.tsx` | Lista 4 procesos con estado visual diferenciado |
| Detalle de proceso | `src/screens/ProcessDetailScreen.tsx` | Muestra atributos completos del proceso seleccionado |
| Alertas | `src/screens/AlertsScreen.tsx` | Muestra 3 alertas con barra de color clasificatoria |
| Perfil | `src/screens/ProfileScreen.tsx` | Toggle funcional, boton de logout activo |

---

## Resultado Esperado por Pantalla

**Login:** Al ingresar `desarrollador@empresa.cl` y `demo1234` y presionar "Ingresar", la app navega al Dashboard. Con credenciales incorrectas o campos vacios aparece el mensaje de error en rojo.

**Dashboard:** Muestra cuatro tarjetas de estado: Bots activos (8), Ejecuciones correctas (24), Errores recientes (3), Procesos en ejecucion (2). Los botones "Ver lista de procesos" y "Consultar alertas recientes" navegan correctamente. El boton "Perfil" en la esquina superior derecha abre el perfil.

**Lista de procesos:** Muestra cuatro procesos:
- Sincronizacion ERP (estado: Error, indicador rojo)
- Carga de pedidos (estado: Correcto, indicador verde)
- Generacion de reportes (estado: En ejecucion, indicador azul)
- Bot de respaldo (estado: Correcto, indicador verde)

Cada tarjeta es presionable y abre el detalle del proceso correspondiente.

**Detalle de proceso:** Muestra nombre del proceso, badge de estado con color correspondiente, ultima ejecucion, duracion, responsable y mensaje de estado. El boton "Revisar alertas" navega a la pantalla de alertas. El enlace "Volver a procesos" regresa a la lista.

**Alertas:** Muestra tres eventos con barra lateral de color:
- Alerta critica (rojo): Error critico en Sincronizacion ERP - 20:15
- Alerta de advertencia (amarillo): Reporte diario supera tiempo esperado - 20:08
- Alerta correcta (verde): Carga de pedidos finalizada - 19:58

**Perfil:** Muestra el correo `desarrollador@empresa.cl` y el rol `Desarrollador`. El Switch de notificaciones cambia visualmente al tocarlo. El boton rojo "Cerrar sesion" limpia el estado y regresa al Login.

---

## Limitaciones Actuales

- No existe conexion a servicios externos: todos los datos son estaticos definidos en `src/data/mockData.ts`
- No hay persistencia de sesion: al cerrar la app o recargaria, vuelve al Login
- El toggle de notificaciones cambia estado local pero no registra el dispositivo en ningun servicio push
- No se ha compilado un APK ni IPA para distribucion independiente
- La navegacion no incluye animaciones de transicion entre pantallas
- El boton fisico "atras" de Android no esta integrado con el sistema de navegacion de la app

---

## Proximos Pasos Tecnicos

1. **API REST:** Reemplazar `mockData.ts` por llamadas HTTP con `fetch` o `axios` a un backend real
2. **Autenticacion real:** Implementar JWT con almacenamiento seguro usando `expo-secure-store`
3. **Notificaciones push:** Integrar Firebase Cloud Messaging (FCM) para alertas en tiempo real
4. **Compilacion distribuible:** Configurar Expo EAS Build para generar APK (Android) e IPA (iOS)
5. **Navegacion nativa:** Migrar a React Navigation para soporte de historial, animaciones y back nativo
6. **Panel web:** Desarrollar interfaz administrativa complementaria para configuracion de bots y usuarios
