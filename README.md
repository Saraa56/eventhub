
# EventHub

Plataforma web para la exploración, organización y gestión de eventos, orientada a centralizar la administración de eventos, asistentes, capacidad y análisis de información.

EventHub es un proyecto personal Full Stack desarrollado bajo una arquitectura modular, priorizando la reutilización de componentes, el código limpio, la experiencia de usuario y la escalabilidad.

## Estado del proyecto

MVP en desarrollo — Etapa de implementación del frontend.

### Funcionalidades implementadas

- [x] Landing page.
- [x] Registro e inicio de sesión simulado.
- [x] Rutas protegidas.
- [x] Exploración de eventos.
- [x] Búsqueda por nombre, ubicación y ciudad.
- [x] Filtrado por categorías.
- [x] Parámetros de búsqueda mediante URL.
- [x] Detalle individual de eventos.
- [x] Visualización de capacidad y ocupación.
- [x] Componentes reutilizables.
- [x] Design System con Tailwind CSS.
- [x] Layout administrativo y Sidebar.
- [x] Cierre de sesión simulado.

### Funcionalidades pendientes

- [ ] Dashboard con indicadores dinámicos.
- [ ] Gestión de eventos.
- [ ] Creación, edición y eliminación de eventos.
- [ ] Inscripciones y control de asistentes.
- [ ] Reportería y análisis de datos.
- [ ] Exportación de reportes.
- [ ] Base de datos PostgreSQL.
- [ ] Backend con Node.js y Express.
- [ ] API REST.
- [ ] Autenticación y autorización real.
- [ ] Pruebas automatizadas.
- [ ] Docker.
- [ ] CI/CD con GitHub Actions.
- [ ] Despliegue.

## Stack tecnológico

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Lucide React
- React Icons

### Backend — 

### Base de datos — Planificada

- PostgreSQL

### Herramientas

- Git
- GitHub
- Figma
- Visual Studio Code
- npm

## Arquitectura

El frontend utiliza una arquitectura modular orientada a funcionalidades (Feature-Based Architecture).

```text
frontend/
└── src/
    ├── assets/
    ├── components/
    │   ├── ui/
    │   ├── layaout/
    │   ├── navbar/
    │   └── footer/
    ├── constants/
    ├── features/
    │   ├── home/
    │   ├── events/
    │   │   ├── components/
    │   │   ├── constants/
    │   │   ├── data/
    │   │   ├── types/
    │   │   └── utils/
    │   └── dashboard/
    │       ├── components/
    │       ├── constants/
    │       └── pages/
    ├── pages/
    ├── routes/
    ├── services/
    ├── types/
    ├── utils/
    ├── App.tsx
    ├── main.tsx
    └── index.css
```

### Arquitectura Full Stack propuesta

```mermaid
flowchart TD
    A[Frontend - React y TypeScript]
    B[API REST - Node.js y Express]
    C[Servicios y reglas de negocio]
    D[Repositorio de datos]
    E[(PostgreSQL)]

    A --> B
    B --> C
    C --> D
    D --> E
```

Actualmente el frontend utiliza datos simulados. Estos serán reemplazados progresivamente por servicios HTTP conectados al backend.

## Diseño UI/UX

El diseño visual y funcional se encuentra documentado en Figma.

[Consultar prototipo de Figma](https://www.figma.com/make/8bGLvtQuxRB7zgqZu2o9Yb/Event-management-web-app?t=iSZZYRag2zMRKApp-1)


## Capturas de pantalla

<img width="1892" alt="Vista de EventHub" src="https://github.com/user-attachments/assets/da599ad3-fc39-407e-9e4d-10529c797170" />

<img width="1297" alt="Interfaz de EventHub" src="https://github.com/user-attachments/assets/32f660ee-f7cb-4824-8f8f-03c06cb7727c" />

<img width="1907" alt="Pantalla de EventHub" src="https://github.com/user-attachments/assets/4e420bd1-d220-4d8b-a679-10abe9c43a85" />

## Instalación y ejecución

### Requisitos

- Node.js compatible con la versión de Vite instalada.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone -b version2 https://github.com/Saraa56/events-hub.git
cd events-hub/frontend
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación estará disponible en:

http://localhost:5173

### Validar calidad del código

```bash
npm run lint
```

### Generar build de producción

```bash
npm run build
```

### Previsualizar el build

```bash
npm run preview
```

## Reportería y análisis de datos

El proyecto contempla un módulo especializado en indicadores de gestión y análisis de información.

- Total de eventos.
- Total de participaciones.
- Ocupación promedio.
- Capacidad disponible.
- Eventos por categoría.
- Eventos por ciudad.
- Análisis de asistencia.
- Ingresos estimados.
- Consultas por rango de fechas.
- Exportación de reportes.

Los indicadores serán obtenidos mediante reglas de negocio y consultas a PostgreSQL cuando se implemente el backend.


## Autor

Sara Otero

Ingeniera de Software.


