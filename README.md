# Trabajo Final Integrador - Angular

Aplicación de gestión desarrollada en Angular para administrar usuarios y productos.

## Funcionalidades

- Routing principal.
- Sidebar permanente.
- Lazy loading para módulos de usuarios y productos.
- Módulo de inicio.
- Lista de productos.
- Detalle de producto mediante ruta dinámica `/productos/:id`.
- Eliminación de productos.
- Lista de usuarios.
- Detalle de usuario mediante ruta dinámica `/usuarios/:id`.
- Formulario de creación de usuario.
- Eliminación de usuarios.
- Cambio de estado activo/inactivo de usuarios.
- Navegación interna con `routerLink`.
- Renderizado de vistas con `router-outlet`.

## Rutas

| Ruta | Descripción |
|---|---|
| `/` | Página de inicio |
| `/productos` | Lista de productos |
| `/productos/:id` | Detalle de producto |
| `/usuarios` | Lista de usuarios |
| `/usuarios/:id` | Detalle de usuario |
| `/usuarios/crear` | Formulario de creación de usuario |

## Instalación

```bash
git clone URL_DEL_REPOSITORIO
cd tarea-routing
npm install
ng serve
