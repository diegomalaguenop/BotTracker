# Casos de Prueba Manual - BotTracker Mobile

**Proyecto:** BotTracker
**Version:** 1.0.0
**Tipo de prueba:** Manual funcional sobre Expo Go / Web (Playwright automatizado)
**Asignatura:** APTC106 - Semana 11 Sumativa 4
**Resultado global:** 20/20 casos PASA

---

## Instrucciones de Ejecucion

1. Ejecutar `npm install` si es la primera vez en el entorno
2. Ejecutar `npx expo start`
3. Escanear el QR con Expo Go en el dispositivo movil
4. Ejecutar cada caso de prueba en el orden indicado
5. Marcar el resultado en el checkbox correspondiente

---

## Modulo 1: Login Simulado

### CP-01: Acceso con credenciales correctas

**Precondicion:** La app se encuentra en la pantalla de Login con los campos vacios.
**Pasos:**
1. Ingresar `desarrollador@empresa.cl` en el campo Correo
2. Ingresar `demo1234` en el campo Contrasena
3. Presionar el boton "Ingresar"

**Resultado esperado:** La app navega al Dashboard. No se muestra ningun mensaje de error.
- [x] Pasa
- [ ] Falla

---

### CP-02: Rechazo de credenciales incorrectas

**Precondicion:** La app se encuentra en la pantalla de Login.
**Pasos:**
1. Ingresar cualquier correo distinto (ej. `test@correo.com`)
2. Ingresar cualquier contrasena (ej. `12345`)
3. Presionar el boton "Ingresar"

**Resultado esperado:** Aparece el mensaje "Correo o contrasena incorrectos. Use las credenciales de demo." en rojo debajo del campo de contrasena. La app no navega.
- [x] Pasa
- [ ] Falla

---

### CP-03: Intento con campos vacios

**Precondicion:** La app se encuentra en la pantalla de Login con los campos vacios.
**Pasos:**
1. No ingresar nada en ningun campo
2. Presionar el boton "Ingresar"

**Resultado esperado:** Aparece el mensaje de error en rojo. La app no navega al Dashboard.
- [x] Pasa
- [ ] Falla

---

### CP-04: Correccion de credenciales tras error

**Precondicion:** Se ha ejecutado CP-02 y el mensaje de error es visible.
**Pasos:**
1. Borrar los campos de correo y contrasena
2. Ingresar `desarrollador@empresa.cl` en Correo
3. Ingresar `demo1234` en Contrasena
4. Presionar "Ingresar"

**Resultado esperado:** El mensaje de error desaparece y la app navega correctamente al Dashboard.
- [x] Pasa
- [ ] Falla

---

## Modulo 2: Dashboard

### CP-05: Visualizacion de metricas del panel

**Precondicion:** Usuario autenticado en el Dashboard.
**Resultado esperado:** Se muestran exactamente cuatro tarjetas con los siguientes valores:
- "Bots activos" → 8
- "Ejecuciones correctas" → 24
- "Errores recientes" → 3
- "Procesos en ejecucion" → 2

- [x] Pasa
- [ ] Falla

---

### CP-06: Navegacion desde Dashboard a Lista de Procesos

**Precondicion:** Usuario en el Dashboard.
**Pasos:** Presionar el boton "Ver lista de procesos".
**Resultado esperado:** Se abre la pantalla de Lista de Procesos con 4 procesos visibles.
- [x] Pasa
- [ ] Falla

---

### CP-07: Navegacion desde Dashboard a Alertas

**Precondicion:** Usuario en el Dashboard.
**Pasos:** Presionar el boton "Consultar alertas recientes".
**Resultado esperado:** Se abre la pantalla de Alertas con 3 registros visibles.
- [x] Pasa
- [ ] Falla

---

### CP-08: Navegacion desde Dashboard a Perfil

**Precondicion:** Usuario en el Dashboard.
**Pasos:** Presionar el boton "Perfil" en la esquina superior derecha.
**Resultado esperado:** Se abre la pantalla de Perfil con los datos del usuario.
- [x] Pasa
- [ ] Falla

---

## Modulo 3: Lista de Procesos

### CP-09: Visualizacion de procesos con estado visual

**Precondicion:** Usuario en la pantalla Lista de Procesos (navegado desde Dashboard).
**Resultado esperado:** Se muestran exactamente 4 procesos con sus estados:
- "Sincronizacion ERP" → estado "Error" (indicador de color rojo)
- "Carga de pedidos" → estado "Correcto" (indicador de color verde)
- "Generacion de reportes" → estado "En ejecucion" (indicador de color azul)
- "Bot de respaldo" → estado "Correcto" (indicador de color verde)

- [x] Pasa
- [ ] Falla

---

### CP-10: Navegacion al detalle de proceso

**Precondicion:** Usuario en la Lista de Procesos.
**Pasos:** Presionar sobre cualquiera de los 4 procesos listados.
**Resultado esperado:** Se abre la pantalla de Detalle mostrando el nombre del proceso seleccionado en el titulo.
- [x] Pasa
- [ ] Falla

---

### CP-11: Boton Volver en Lista de Procesos

**Precondicion:** Usuario en la Lista de Procesos.
**Pasos:** Presionar el boton "Volver" en la esquina superior izquierda.
**Resultado esperado:** La app regresa al Dashboard.
- [x] Pasa
- [ ] Falla

---

## Modulo 4: Detalle de Proceso

### CP-12: Datos completos del proceso con error

**Precondicion:** Seleccionar "Sincronizacion ERP" desde la lista de procesos.
**Resultado esperado:** Se muestran todos los atributos:
- Nombre: "Sincronizacion ERP"
- Estado: "Error" (texto en rojo, pill o badge con color rojo)
- Ultima ejecucion: 05/05/2026 20:15
- Duracion: 3 min 40 seg
- Responsable: Equipo automatizacion
- Mensaje: "Error de conexion con servidor"

- [x] Pasa
- [ ] Falla

---

### CP-13: Datos del proceso en ejecucion activa

**Precondicion:** Seleccionar "Generacion de reportes" desde la lista de procesos.
**Resultado esperado:**
- Estado: "En ejecucion" (texto con color azul)
- Duracion: "En curso"
- Mensaje: "Generando reporte diario"

- [x] Pasa
- [ ] Falla

---

### CP-14: Navegacion a Alertas desde Detalle de Proceso

**Precondicion:** Usuario en la pantalla de Detalle de cualquier proceso.
**Pasos:** Presionar el boton "Revisar alertas".
**Resultado esperado:** Se abre la pantalla de Alertas con los 3 registros.
- [x] Pasa
- [ ] Falla

---

### CP-15: Boton Volver en Detalle de Proceso

**Precondicion:** Usuario en la pantalla de Detalle de cualquier proceso.
**Pasos:** Presionar el enlace o boton "Volver a procesos".
**Resultado esperado:** Regresa a la Lista de Procesos.
- [x] Pasa
- [ ] Falla

---

## Modulo 5: Alertas

### CP-16: Visualizacion de alertas con clasificacion visual

**Precondicion:** Usuario en la pantalla de Alertas.
**Resultado esperado:** Se muestran exactamente 3 alertas con barra lateral de color:
- Alerta con barra roja: "Error critico: Sincronizacion ERP" → 20:15 → descripcion sobre fallo de conexion
- Alerta con barra amarilla/naranja: "Reporte diario demoro mas de lo esperado" → 20:08
- Alerta con barra verde: "Carga de pedidos finalizada" → 19:58

- [x] Pasa
- [ ] Falla

---

### CP-17: Boton Volver en Alertas

**Precondicion:** Usuario en la pantalla de Alertas.
**Pasos:** Presionar el boton "Volver".
**Resultado esperado:** La app regresa a la pantalla de origen. Si se llego desde el Dashboard, regresa al Dashboard. Si se llego desde el Detalle de un proceso, regresa al Detalle.
- [x] Pasa
- [ ] Falla

---

## Modulo 6: Perfil y Configuracion

### CP-18: Visualizacion de datos de usuario

**Precondicion:** Usuario en la pantalla Perfil.
**Resultado esperado:** Se muestran los datos del usuario:
- Correo: `desarrollador@empresa.cl`
- Rol: `Desarrollador`

- [x] Pasa
- [ ] Falla

---

### CP-19: Toggle de notificaciones

**Precondicion:** Usuario en la pantalla Perfil.
**Pasos:** Tocar el Switch "Activar notificaciones".
**Resultado esperado:** El switch cambia de estado visual (activado o desactivado). El cambio persiste mientras la pantalla este activa.
- [x] Pasa
- [ ] Falla

---

### CP-20: Cierre de sesion

**Precondicion:** Usuario en la pantalla Perfil.
**Pasos:** Presionar el boton rojo "Cerrar sesion".
**Resultado esperado:** La app navega a la pantalla de Login. Los campos de correo y contrasena aparecen vacios. El proceso seleccionado previamente queda limpio (sin estado previo).
- [x] Pasa
- [ ] Falla

---

## Resumen de Cobertura

| Modulo | Casos | Casos Criticos | Resultado |
|---|---|---|---|
| Login | CP-01 a CP-04 | CP-01, CP-02 | 4/4 PASA |
| Dashboard | CP-05 a CP-08 | CP-05 | 4/4 PASA |
| Lista de procesos | CP-09 a CP-11 | CP-09, CP-10 | 3/3 PASA |
| Detalle de proceso | CP-12 a CP-15 | CP-12 | 4/4 PASA |
| Alertas | CP-16, CP-17 | CP-16 | 2/2 PASA |
| Perfil y configuracion | CP-18 a CP-20 | CP-20 | 3/3 PASA |
| **Total** | **20 casos** | **8 criticos** | **20/20 PASA** |

---

## Observaciones Adicionales

- Pruebas ejecutadas de forma automatizada con Playwright sobre la version web de la app (`npx expo start --web`)
- Todos los datos mostrados son simulados y provienen de `src/data/mockData.ts`
- La aplicacion no requiere conexion a internet para funcionar
- Los datos no cambian entre sesiones (no hay persistencia ni backend)
- Screenshots de evidencia disponibles en `docs/screenshots/`
