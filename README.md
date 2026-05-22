# BotTracker Mobile

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Expo](https://img.shields.io/badge/Expo-SDK%2054-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Estado](https://img.shields.io/badge/estado-Entrega%20Final%20Semana%2011-green)

Aplicativo movil desarrollado como propuesta minima viable (MVP) para el monitoreo de procesos automatizados. Permite a equipos de desarrollo visualizar el estado de bots, scripts y automatizaciones empresariales directamente desde un dispositivo movil.

---

## Descripcion del Proyecto

BotTracker resuelve la necesidad de visibilidad inmediata sobre procesos automatizados que corren en segundo plano. En entornos donde multiples bots sincronizan datos, generan reportes o ejecutan respaldos, el equipo tecnico necesita saber rapidamente si algo falla, cuanto demoro y quien es el responsable.

Esta version MVP demuestra el flujo completo de la aplicacion con datos simulados: autenticacion, panel de estado, lista de procesos, detalle por proceso, alertas clasificadas y configuracion de perfil.

**Asignatura:** APTC106
**Entrega:** Semana 11 - Sumativa 4
**Tipo de entrega:** Prototipo funcional MVP ejecutado mediante Expo Go

---

## Tecnologias Utilizadas

| Tecnologia | Version |
|---|---|
| React Native | 0.81.5 |
| Expo SDK | ~54.0.0 |
| TypeScript | ~5.9.2 |
| React | ^19.1.0 |
| expo-status-bar | ~3.0.8 |
| react-native-safe-area-context | ~5.6.0 |
| Node.js (recomendado) | 18 LTS o 20 LTS |

---

## Funcionalidades del MVP

- Autenticacion simulada con validacion de credenciales
- Panel principal con metricas de estado: bots activos, ejecuciones correctas, errores recientes y procesos en curso
- Lista de procesos automatizados con estado visual diferenciado (correcto, en ejecucion, error)
- Detalle de proceso con ultima ejecucion, duracion, responsable y mensaje de estado
- Panel de alertas con clasificacion visual: critico (rojo), advertencia (amarillo), correcto (verde)
- Perfil con datos de usuario, rol, toggle de notificaciones y cierre de sesion
- Navegacion entre todas las pantallas mediante sistema de rutas basado en estado
- Tema visual consistente centralizado con colores semanticos

---

## Estructura del Proyecto

```
BotTracker/
├── App.tsx                          Punto de entrada y estado de navegacion global
├── app.json                         Configuracion de Expo (nombre, version, orientacion)
├── package.json                     Dependencias y scripts npm
├── tsconfig.json                    Configuracion TypeScript en modo strict
├── README.md                        Documentacion principal del proyecto
├── docs/
│   ├── deployment.md                Guia de despliegue local con Expo Go
│   ├── testing.md                   Casos de prueba manuales del MVP
│   └── postmortem.md                Reflexion tecnica y decisiones del proyecto
├── src/
│   ├── screens/
│   │   ├── LoginScreen.tsx          Autenticacion con validacion de credenciales
│   │   ├── DashboardScreen.tsx      Panel principal con metricas de estado
│   │   ├── ProcessListScreen.tsx    Lista de procesos registrados
│   │   ├── ProcessDetailScreen.tsx  Detalle individual de un proceso
│   │   ├── AlertsScreen.tsx         Alertas recientes clasificadas
│   │   └── ProfileScreen.tsx        Perfil y configuracion del usuario
│   ├── components/
│   │   ├── StatusCard.tsx           Tarjeta de metrica para el dashboard
│   │   ├── ProcessCard.tsx          Elemento de lista para procesos
│   │   └── theme.ts                 Paleta de colores y etiquetas de estado
│   └── data/
│       └── mockData.ts              Datos simulados de procesos y alertas
└── assets/                          Recursos estaticos
```

---

## Instalacion

Requisito previo: tener Node.js 18 LTS o 20 LTS instalado.

```bash
npm install
```

Descarga todas las dependencias definidas en `package.json`. Solo se ejecuta una vez por entorno o luego de clonar el repositorio.

---

## Ejecucion

```bash
npx expo start
```

Este comando inicia el Metro Bundler, muestra un codigo QR en la terminal y abre la interfaz de Expo en el navegador. No requiere instalacion previa de Expo CLI de forma global.

### Opciones adicionales

```bash
# Ejecutar directamente en Android (requiere emulador o ADB)
npx expo start --android

# Ejecutar directamente en iOS (requiere Mac con Xcode)
npx expo start --ios

# Ejecutar en navegador web
npx expo start --web
```

---

## Prueba con Expo Go

Expo Go permite ejecutar la aplicacion en un dispositivo fisico sin compilar un APK ni un IPA.

**Pasos:**

1. Descargar **Expo Go** desde Google Play Store (Android) o App Store (iOS)
2. Ejecutar `npx expo start` en la terminal del proyecto
3. En Android: abrir Expo Go y escanear el QR desde la opcion "Scan QR code"
4. En iOS: apuntar la camara nativa del dispositivo al QR y tocar la notificacion que aparece
5. La aplicacion carga automaticamente en el dispositivo

> El computador y el dispositivo movil deben estar conectados a la misma red Wi-Fi.

---

## Credenciales de Demo

Para acceder al sistema usar las siguientes credenciales:

| Campo | Valor |
|---|---|
| Correo | `desarrollador@empresa.cl` |
| Contrasena | `demo1234` |

> Estas credenciales estan definidas como constantes en `src/screens/LoginScreen.tsx` con fines academicos de demostracion. Al ingresar datos incorrectos, aparece un mensaje de error en pantalla.

---

## Estado Actual

Esta version corresponde a la **entrega final de Semana 11 - Sumativa 4** de la asignatura APTC106. El prototipo se ejecuta mediante Expo Go y demuestra el flujo completo de la aplicacion con datos simulados. No incluye conexion a servicios externos ni base de datos real.

El codigo compila sin errores bajo TypeScript en modo strict (`tsconfig.json`).

---

## Mejoras Futuras

- Conexion a API REST para obtener datos de procesos y alertas en tiempo real
- Autenticacion real con JWT y almacenamiento seguro con `expo-secure-store`
- Notificaciones push con Firebase Cloud Messaging (FCM)
- Filtros y busqueda en la lista de procesos
- Historial de ejecuciones con graficos
- Panel web administrativo complementario para configuracion de bots y usuarios
- Tests automatizados con Jest y React Native Testing Library
- Publicacion en tiendas con Expo EAS Build (APK para Android, IPA para iOS)
- Soporte de tema oscuro
