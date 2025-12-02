# ProyectoFinal-Gomez
Entrega final - Frontend SPA e-commerce con React + Firestore

## Descripción
Single Page Application (SPA) hecha en React que muestra un catálogo de productos desde Firestore. Permite ver detalle de producto, agregar al carrito, administrar carrito con Context, y realizar checkout generando una orden en Firestore.

## Tecnologías
- React (create-react-app)
- React Router v6
- Firebase Firestore (modular SDK v9)
- Bootstrap (opcional)

## Estructura principal
(ver carpeta `/src` en el repo)

## Requisitos / funcionalidades implementadas
- Listado dinámico de productos desde Firestore
- Vista detalle con `ItemCount` y ocultación luego de agregar
- Navegación SPA con React Router
- Estado global del carrito con Context (mostrar icono con total unidades)
- Creación de un documento en Firestore al confirmar compra (se muestra el ID)
- Loaders y mensajes condicionales (sin stock, carrito vacío, etc.)

## Cómo correr
1. `npm install`
2. Crear un archivo `.env.local` con las variables de Firebase (ver `.env.local.example`)
3. `npm start`

## Notas
Si usás variables de entorno, no olvides pasárselas al profesor o incluir `.env.local.example` con los nombres de las variables sin valores.

