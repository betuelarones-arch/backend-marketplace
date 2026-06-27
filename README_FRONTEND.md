# Frontend integration - Nuevos endpoints del backend

Este README describe los endpoints nuevos del backend que el frontend debe consumir.

## Base URL

- Backend: `https://<tu-backend>.onrender.com` (o `http://localhost:3301` en desarrollo)

---

## Autenticación

### Registro
- Método: `POST`
- Ruta: `/api/auth/register`
- Body JSON:
  - `email` (string)
  - `password` (string)
  - `role` (string, opcional, `customer` por defecto)

#### Ejemplo
```json
{
  "email": "user@example.com",
  "password": "Secret123",
  "role": "customer"
}
```

### Login
- Método: `POST`
- Ruta: `/api/auth/login`
- Body JSON:
  - `email` (string)
  - `password` (string)

#### Ejemplo
```json
{
  "email": "user@example.com",
  "password": "Secret123"
}
```

#### Respuesta esperada
- `token`: JWT para enviar en `Authorization: Bearer <token>`
- `user`: información básica del usuario

---

## Categories

### Obtener categorías
- Método: `GET`
- Ruta: `/api/categories`
- Acceso: público

### Crear categoría
- Método: `POST`
- Ruta: `/api/categories`
- Acceso: `admin` (requiere token JWT)
- Body JSON:
  - `nombre` (string)

#### Ejemplo
```json
{
  "nombre": "Electrónica"
}
```

---

## Products

### Obtener productos
- Método: `GET`
- Ruta: `/api/products`
- Acceso: público
- Query opcional:
  - `categoryId`: filtra por categoría

#### Ejemplo
- `/api/products`
- `/api/products?categoryId=1`

### Obtener producto por ID
- Método: `GET`
- Ruta: `/api/products/:id`
- Acceso: público

### Crear producto
- Método: `POST`
- Ruta: `/api/products`
- Acceso: `admin`
- Body JSON:
  - `nombre` (string)
  - `precio` (number)
  - `descripcion` (string, opcional)
  - `imageUrl` (string, opcional)
  - `categoryId` (number, opcional)

### Actualizar producto
- Método: `PUT`
- Ruta: `/api/products/:id`
- Acceso: `admin`
- Body JSON puede incluir cualquiera de:
  - `nombre`
  - `precio`
  - `descripcion`
  - `imageUrl`
  - `categoryId`

### Eliminar producto
- Método: `DELETE`
- Ruta: `/api/products/:id`
- Acceso: `admin`

---

## Recomendaciones para el frontend

- Guardar el token JWT en `localStorage` o `sessionStorage`.
- Enviar el header `Authorization: Bearer <token>` en todas las rutas protegidas (`/api/categories` POST, `/api/products` POST/PUT/DELETE).
- Usar `/api/products?categoryId=<id>` para implementar el filtro por categoría.
- Ajustar `FRONTEND_URL` en el backend a la URL final desplegada en Vercel.
