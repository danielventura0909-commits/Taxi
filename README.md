# TaxiFleet 🚖
> **Sistema Integral de Gestión para Flotilla de Taxis**
> Versión 1.0.0 | Desarrollado con Expo SDK 57, React Native, TypeScript y Tailwind CSS.

---

## 📋 Descripción del Proyecto

**TaxiFleet** es una plataforma móvil y web premium diseñada para optimizar y administrar la operación de una flotilla de taxis en tiempo real. La aplicación integra tres vistas de usuario altamente personalizadas y estructuradas según el rol del usuario: **Clientes**, **Conductores** y **Administradores**.

Su diseño visual sigue una estética de Dribbble Premium en modo oscuro (*Dark Mode*) con un fondo negro puro (`#09090B`) y acentos dorados metalizados (`#F5C000`), proporcionando una experiencia de usuario moderna y limpia.

---

## 🛠️ Arquitectura y Tecnologías

El sistema utiliza un ecosistema tecnológico moderno y de alto rendimiento:

*   **Framework Principal**: [Expo SDK 57](https://expo.dev/) (React Native) para desarrollo ágil y multiplataforma.
*   **Enrutador**: `expo-router` con navegación basada en archivos.
*   **Lenguaje**: [TypeScript](https://www.typescriptlang.org/) para tipado estático seguro.
*   **Estilos**: [NativeWind v4](https://www.nativewind.dev/) (Tailwind CSS) + CSS Variables para maquetación ágil en dispositivos nativos.
*   **Micro-animaciones**: `react-native-reanimated` para transiciones e interacciones táctiles de alta respuesta visual.
*   **Manejo de Insets**: `react-native-safe-area-context` para posicionar elementos fuera de las barras de navegación de dispositivos iOS/Android.

---

## ⚙️ Características por Perfil de Usuario

### 1. Perfil Cliente (Pasajero VIP)
*   **Simulador de Rutas Interactivo**: Permite simular viajes ingresando dirección de origen y destino (ej. Zona 10 a Zona 12) con cálculo de tarifa estimado en tiempo real y timeline de seguimiento (Buscando ➔ Asignado ➔ En curso).
*   **Direcciones Guardadas**: Swiping horizontal de direcciones rápidas (Casa, Trabajo, Universidad) para autocompletar destinos con un clic.
*   **Historial Filtrado**: Separado en viajes *En Curso* (con opción de cancelación inmediata) e historial de viajes *Finalizados*.
*   **Métodos de Pago**: Soporte y visualización de cobros vía Tarjeta (Visa) o Efectivo.
*   **Reportes**: Botón de reporte de incidentes en vivo que envía avisos al soporte técnico.

### 2. Perfil Conductor (Chofer Profesional)
*   **Consola de Despacho**: Switch animado para cambiar a "En Servicio" y un simulador de mapa GPS interactivo.
*   **Desglose de Caja**: Visualización detallada de ganancias cobradas a través de Tarjeta vs Efectivo.
*   **Ajustes de Chofer**: Registro de Licencia de Conducir, auto-aceptación de viajes, radio de despacho máximo y zona preferencial.
*   **Retiro de Fondos**: Opción de solicitar el cobro del saldo diario acumulado por transferencia bancaria o en efectivo.
*   **Seguridad**: Botón SOS de pánico instantáneo que avisa a la central de administración.

### 3. Perfil Administrador (Consola de Operaciones)
*   **Dashboard Estadístico**: Resumen de ingresos totales, ocupación de conductores activos, viajes totales e incidencias.
*   **Control de Empleados**: Lista detallada de choferes asignados, indicando el vehículo (placa y modelo), calificación de estrellas, estado actual, total generado por conductor y la **Comisión neta para la Plataforma (20%)**.
*   **Gestión de Alertas**: Visualización en vivo de incidentes graves (SOS, desvíos de ruta, excesos de velocidad).

---

## 🚀 Guía de Instalación y Ejecución

### Requisitos Previos
*   Node.js (versión 20.16.0 o superior recomendada)
*   Dispositivo móvil con la app **Expo Go** instalada (disponible en Play Store y App Store) o emuladores activos.

### Paso 1: Clonar y Acceder al Directorio
```bash
git clone https://github.com/danielventura0909-commits/Taxi.git
cd Taxi
```

### Paso 2: Instalar Dependencias
Instala los paquetes de Node necesarios para el proyecto:
```bash
npm install
```

### Paso 3: Iniciar el Servidor de Desarrollo
Lanza el compilador Metro bundler de Expo:
```bash
npx expo start
```

### Paso 4: Visualizar en Expo Go
*   **Android/iOS**: Abre la aplicación de **Expo Go** en tu teléfono, escanea el código QR generado en la terminal de tu computadora y la aplicación se cargará de inmediato.
*   **Web**: Presiona la tecla **`w`** en la terminal para abrirlo en el navegador web local.
