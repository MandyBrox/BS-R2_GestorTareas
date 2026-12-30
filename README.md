# Gestor de tareas

## Descripción

Aplicación web desarrollada para clase con React y Bootstrap que permite organizar y gestionar tareas.

El usuario puede añadir tareas indicando un título, una prioridad y una fecha límite. También puede marcar las tareas como completadas, volver a abrirlas o eliminarlas mediante una ventana de confirmación.

La aplicación incorpora filtros para visualizar todas las tareas, las pendientes o las completadas, además de un contador que muestra el número de tareas pendientes.

Los datos se guardan en el almacenamiento local del navegador (`localStorage`), por lo que las tareas se mantienen aunque se cierre o se actualice la página.

## Tecnologías utilizadas

- **React:** desarrollo de la interfaz mediante componentes y gestión del estado.
- **JavaScript:** lógica de la aplicación y gestión de eventos.
- **Vite:** herramienta de desarrollo y compilación.
- **Bootstrap 5:** estructura, componentes y diseño responsive.
- **CSS:** personalización visual de la aplicación.
- **localStorage:** almacenamiento persistente de las tareas en el navegador.

## Instalación y ejecución

Para ejecutar el proyecto en local, es necesario tener instalado Node.js y npm.

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/MandyBrox/BS-R2_GestorTareas
   ```

2. Acceder a la carpeta del proyecto:

   ```bash
   cd BS-R2_GestorTareas
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección local que proporciona Vite.

## Estructura de componentes

La aplicación está organizada en diferentes componentes para separar responsabilidades y facilitar su mantenimiento.

```text
src/
├── components/
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   ├── TaskItem.jsx
│   └── Filters.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

### App.jsx

Es el componente principal y se encarga de gestionar el estado global de las tareas y los filtros.

Contiene las funciones para añadir, eliminar y modificar el estado de las tareas. También calcula las tareas pendientes y las que deben mostrarse según el filtro seleccionado.

Utiliza `useState` para gestionar el estado y `useEffect` para guardar los cambios en `localStorage`.

### TaskForm.jsx

Contiene el formulario para crear nuevas tareas.

Permite introducir el título, seleccionar la prioridad (baja, media o alta) y establecer una fecha límite.

Incluye validación del título, que debe tener al menos tres caracteres. Si no cumple el requisito, se muestra un mensaje de error.

### TaskList.jsx

Se encarga de mostrar el listado de tareas.

Recibe las tareas que debe mostrar y utiliza el método `map()` para generar un componente `TaskItem` por cada una.

### TaskItem.jsx

Representa cada tarea individual.

Muestra su título, fecha límite y prioridad. Permite marcarla como completada o volver a abrirla, así como eliminarla mediante un modal de confirmación.

### Filters.jsx

Contiene los botones para filtrar las tareas por estado:

- Todas.
- Pendientes.
- Completadas.

El botón seleccionado se distingue visualmente del resto.

## Funcionalidades implementadas

- Creación de tareas mediante un formulario controlado.
- Validación del título.
- Selección de prioridad.
- Asignación de fecha límite.
- Visualización de todas las tareas.
- Marcado de tareas como completadas y posibilidad de reabrirlas.
- Eliminación de tareas con confirmación.
- Filtrado por estado.
- Contador de tareas pendientes.
- Persistencia de datos mediante `localStorage`.
- Diseño responsive y personalización visual.

## Gestión del estado y persistencia

El estado de las tareas se gestiona desde el componente principal `App.jsx` mediante `useState`.

Los componentes secundarios reciben mediante props los datos y las funciones necesarias para interactuar con las tareas. De esta manera, se centraliza la gestión de la información.

La persistencia se realiza utilizando `useEffect`, que actualiza `localStorage` cada vez que cambia el estado de las tareas. Al iniciar la aplicación, se recuperan los datos almacenados previamente.

## Uso de recursos externos y asistencia

Para el desarrollo se ha consultado la documentación oficial de React, Bootstrap y Vite.

También se ha utilizado ChatGPT como herramienta de apoyo para resolver dudas, comprender conceptos y revisar errores. Algunos fragmentos de código y propuestas de estilos CSS se han generado con esta asistencia y posteriormente se han adaptado e integrado en el proyecto.

El código se ha trabajado de forma progresiva, comprobando el funcionamiento de los componentes y comprendiendo la lógica utilizada.