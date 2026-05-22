# Postmortem Tecnico - BotTracker Mobile

**Proyecto:** BotTracker
**Version:** 1.0.0
**Asignatura:** APTC106 - Semana 11 Sumativa 4
**Fecha de entrega:** Mayo 2026

---

## Que se Logro

BotTracker entrega un prototipo funcional y navegable de una aplicacion movil para el monitoreo de procesos automatizados. Los objetivos del MVP se cumplieron en su totalidad:

- Seis pantallas implementadas y navegables sin errores: Login, Dashboard, Lista de Procesos, Detalle de Proceso, Alertas y Perfil.
- Representacion visual diferenciada de los tres estados de proceso: correcto (verde), en ejecucion (azul) y con error (rojo), mediante colores y etiquetas consistentes en toda la aplicacion.
- Autenticacion simulada con validacion de credenciales para el contexto de demostracion academica.
- Panel de metricas con cuatro indicadores clave del estado del sistema.
- Detalle completo por proceso: ultima ejecucion, duracion, responsable y mensaje de estado.
- Alertas clasificadas por tipo con codificacion visual de color.
- Configuracion de perfil con toggle de notificaciones funcional a nivel de estado local y cierre de sesion.
- Arquitectura limpia con TypeScript en modo strict, sin errores de compilacion.
- Tema visual unificado extraido de un modulo central (`theme.ts`).
- Datos simulados realistas que representan procesos empresariales verosimiles.
- Documentacion tecnica completa: README, guia de despliegue, casos de prueba y postmortem.

---

## Decisiones Tecnicas

### React Native + Expo sobre otras alternativas

Se eligio React Native con Expo por tres razones principales:

**Desarrollo multiplataforma:** una sola base de codigo funciona en iOS y Android. Esto es critico en un contexto academico donde el tiempo disponible es limitado.

**Expo simplifica el ciclo de trabajo:** elimina la necesidad de configurar Xcode, Android Studio o SDKs nativos. Con `npx expo start` y Expo Go en el dispositivo, el prototipo es ejecutable en minutos.

**Ecosistema TypeScript maduro:** la combinacion React Native + TypeScript esta bien documentada, cuenta con tipos oficiales para todos los componentes y herramientas como `tsconfig strict` para garantizar calidad de codigo.

Alternativas descartadas:
- **Flutter/Dart:** requeriria aprender Dart desde cero, lengua fuera del stack del equipo. El tiempo de rampa no justifica la ventaja de rendimiento en un MVP.
- **Desarrollo nativo separado (Swift + Kotlin):** duplica el esfuerzo para el mismo resultado visual.
- **Progressive Web App:** menor acceso a APIs del dispositivo y experiencia menos nativa.

### Navegacion manual con useState en lugar de React Navigation

La decision de implementar navegacion con `useState` en `App.tsx` fue deliberada para esta version del MVP:

**Ventajas de la decision:**
- Para seis pantallas sin historial complejo, una maquina de estados simple es mas directa de leer y depurar.
- No agrega dependencias externas (React Navigation requiere varios paquetes adicionales).
- No requiere configuracion de navegadores anidados, tabs, stacks ni linking.
- La logica de navegacion es completamente visible en un solo archivo (`App.tsx`).

**Contrapartidas conocidas:**
- No hay animaciones de transicion entre pantallas.
- El boton fisico "atras" de Android no esta integrado.
- No hay deep linking ni soporte para URLs.
- Escalar a mas de 10-12 pantallas haria este patron dificil de mantener.

Para una version de produccion o con mas pantallas, React Navigation es la decision correcta.

### Datos simulados en lugar de API real

Centralizar los datos en `src/data/mockData.ts` permitio varias ventajas:

- El desarrollo de la interfaz no depende de la disponibilidad de un backend.
- Los tipos de datos (`Process`, `Alert`, `ProcessStatus`, `AlertType`) estan definidos y exportados con TypeScript, lo que facilita su reemplazo futuro por llamadas a una API sin modificar los componentes visuales.
- Los datos simulados son verosimiles (nombres de procesos empresariales reales, estados coherentes, horarios plausibles), lo que da credibilidad al prototipo en una demostracion.

### TypeScript en modo strict

Habilitar `strict: true` en `tsconfig.json` fue una decision de calidad desde el inicio del proyecto:

- Obliga a tipar correctamente todas las props, estados y funciones.
- Reduce la probabilidad de errores en tiempo de ejecucion.
- Mejora el autocompletado y la navegacion de codigo en el editor.
- El costo es mayor tiempo de escritura inicial, pero el beneficio en mantenibilidad y deteccion temprana de errores lo justifica.

---

## Dificultades Encontradas

**Compatibilidad de versiones en Expo SDK:** Las versiones de `@types/react`, `typescript` y `react-native` deben ser mutuamente compatibles con la version de Expo SDK elegida. Las incompatibilidades generan advertencias durante `npm install` y pueden causar errores de tipos en tiempo de compilacion.

**SafeArea en diferentes dispositivos:** El comportamiento de `SafeAreaView` varia entre iOS (con notch o dynamic island) y Android (con diferentes alturas de barra de estado). Se resolvio usando `SafeAreaProvider` del paquete `react-native-safe-area-context` en lugar del componente nativo incluido en React Native.

**Tipado de colores en StyleSheet:** React Native requiere que los valores de color en estilos dinamicos sean strings. Si se pasan variables de tipo incorrecto, TypeScript lo marca con error. Se resolvio centralizando todos los colores en `theme.ts` con tipos inferidos correctamente.

**Logica de retorno contextual desde Alertas:** La pantalla de Alertas puede accederse desde tres origenes distintos: el Dashboard, la Lista de Procesos y el Detalle de Proceso. Implementar el boton "Volver" que regrese al origen correcto requirio revisar el estado de `selectedProcess` en `App.tsx` para determinar el destino de navegacion apropiado.

**Teclado virtual en Login:** En dispositivos fisicos, el teclado virtual puede tapar el formulario de Login cuando el usuario selecciona el campo de contrasena. El contenedor actual es un `View` simple y no incluye `KeyboardAvoidingView`. Esto no rompe la funcionalidad pero puede requerir scroll manual en pantallas pequenas.

---

## Limitaciones del Prototipo

**Sin persistencia de sesion:** Al cerrar la app o recargarla, todo el estado se pierde. No hay almacenamiento local (AsyncStorage, expo-secure-store) ni sesion remota.

**Sin conectividad real:** No existe ninguna llamada HTTP. Todos los datos son estaticos definidos en `mockData.ts`. La app funciona sin internet.

**Notificaciones decorativas:** El toggle de notificaciones en el Perfil cambia el estado local del componente pero no registra el dispositivo en ningun servicio de notificaciones push (FCM, APNs).

**Un solo usuario hardcoded:** El sistema contempla un unico usuario (`desarrollador@empresa.cl`). No hay gestion de multiples roles, perfiles ni permisos.

**Sin paginacion:** La lista de procesos siempre muestra los mismos 4 elementos. No hay carga dinamica, filtros ni scroll infinito.

**Sin manejo de errores de red:** Al no haber llamadas HTTP, tampoco hay estados de carga (loading spinners), error de red ni logica de reintento.

**Navegacion sin historial nativo:** El boton fisico "atras" de Android no esta mapeado al sistema de navegacion de la app. Solo funcionan los botones de navegacion propios de cada pantalla.

**Sin compilacion para distribucion:** No se ha generado un APK ni un IPA. La distribucion es exclusivamente via Expo Go.

---

## Mejoras Futuras Recomendadas

### Corto plazo (iteracion 1-2)

- Integrar una API REST para reemplazar `mockData.ts` por datos reales con `fetch` o `axios`
- Implementar autenticacion con token JWT y almacenamiento seguro con `expo-secure-store`
- Agregar estados de carga y manejo de errores de red (skeleton screens, mensaje de error, boton de reintento)
- Envolver el formulario de Login en `KeyboardAvoidingView` para mejor experiencia en dispositivos fisicos

### Mediano plazo (iteracion 3-5)

- Migrar la navegacion a **React Navigation** con soporte de historial, animaciones y boton atras nativo
- Configurar **Firebase Cloud Messaging** para notificaciones push reales ante fallos de procesos
- Agregar filtros por estado y busqueda por nombre en la lista de procesos
- Implementar paginacion o scroll infinito para listas largas de procesos

### Largo plazo

- Publicar en App Store y Google Play con **Expo EAS Build** (genera APK e IPA sin necesidad de Mac para Android)
- Desarrollar **panel web administrativo** complementario para configuracion de bots, usuarios y reportes
- Agregar graficos de historico de ejecuciones con una libreria como Victory Native o Recharts
- Implementar suite de tests automatizados con Jest y React Native Testing Library
- Soporte de tema oscuro
- Internacionalizacion (i18n) para soporte multiidioma
