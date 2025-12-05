# Sistema de Autenticación Completo

Una aplicación web completa de autenticación con registro, inicio de sesión, perfil editable y eliminación de cuenta.

## Características

- Registro de nuevos usuarios
- Inicio de sesión con JWT
- Perfil de usuario
- Editar nombre del usuario
- Eliminar cuenta
- Seguridad con encriptación de contraseñas (bcryptjs)
- Base de datos en MongoDB Atlas

## Requisitos Previos

- Node.js (v14 o superior)
- npm (incluido con Node.js)
- Cuenta en MongoDB Atlas

## Instalación del Backend

### 1. Configurar MongoDB Atlas

1. Crea una cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crea un nuevo cluster (proyecto)
3. Crea un usuario de base de datos y anota la contraseña
4. Obtén tu string de conexión (Connection String)

### 2. Instalar dependencias del Backend

```bash
cd backend
npm install
```

### 3. Configurar variables de entorno

Edita el archivo `.env` en la carpeta backend:

```
PORT=5000
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/auth_db?retryWrites=true&w=majority
JWT_SECRET=tu_clave_secreta_muy_segura_aqui_2024
```

**Reemplaza:**
- `usuario`: Tu usuario de MongoDB Atlas
- `contraseña`: Tu contraseña de MongoDB Atlas
- `cluster`: Tu nombre de cluster
- `JWT_SECRET`: Una clave aleatoria y segura

### 4. Iniciar el Backend

```bash
# En producción
npm start

# En desarrollo (con recarga automática)
npm run dev
```

Deberías ver: ` Servidor ejecutándose en http://localhost:5000`

## Configuración del Frontend

### 1. Abrir el Frontend

Simplemente abre el archivo `frontend/index.html` en tu navegador o usa un servidor local:

```bash
cd frontend
# Si tienes Python instalado:
python -m http.server 8000

# O si tienes Node.js:
npx http-server
```

Luego accede a `http://localhost:8000` (o el puerto que sea)

## API Endpoints

### Autenticación

#### Registro
```
POST /api/auth/registro
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "contraseña": "password123"
}
```

#### Inicio de Sesión
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "contraseña": "password123"
}
```

### Usuario (Requiere Token)

#### Obtener Perfil
```
GET /api/usuario/perfil
Authorization: Bearer {token}
```

#### Editar Nombre
```
PUT /api/usuario/editar-nombre
Authorization: Bearer {token}
Content-Type: application/json

{
  "nuevoNombre": "Nuevo Nombre"
}
```

#### Eliminar Cuenta
```
DELETE /api/usuario/eliminar-cuenta
Authorization: Bearer {token}
Content-Type: application/json

{
  "contraseña": "password123"
}
```

## Estructura del Proyecto

```
chat web/
├── backend/
│   ├── config/
│   │   └── db.js                 # Configuración de MongoDB
│   ├── middleware/
│   │   └── autenticar.js         # Middleware de JWT
│   ├── models/
│   │   └── Usuario.js            # Modelo de Usuario
│   ├── routes/
│   │   ├── auth.js               # Rutas de autenticación
│   │   └── perfil.js             # Rutas de perfil
│   ├── .env                       # Variables de entorno
│   ├── .gitignore                # Archivos a ignorar
│   ├── package.json              # Dependencias
│   └── server.js                 # Archivo principal
│
└── frontend/
    ├── index.html                # Estructura HTML
    ├── style.css                 # Estilos CSS
    └── script.js                 # Lógica JavaScript
```

## 🚀 Flujo de la Aplicación

1. **Inicio**: Usuario ve pantalla de bienvenida
2. **Registro**: Crea una nueva cuenta con nombre, email y contraseña
3. **Login**: Inicia sesión con email y contraseña
4. **Perfil**: Ve su información (nombre, email, fecha de registro)
5. **Editar**: Puede cambiar su nombre
6. **Eliminar**: Puede eliminar su cuenta (requiere confirmar contraseña)
7. **Cerrar Sesión**: Sale de la aplicación

## 🔐 Seguridad

- Las contraseñas se encriptan con bcryptjs (10 rounds de salt)
- Los tokens JWT expiran después de 7 días
- Se valida el token en cada petición protegida
- Las contraseñas no se envían nunca en respuestas del servidor
- Se valida la contraseña al eliminar la cuenta

## 🐛 Solución de Problemas

### Error: "Cannot GET /api/usuario/perfil"
- Verifica que el token esté siendo enviado correctamente
- Asegúrate de que el header sea: `Authorization: Bearer {token}`

### Error: "MongoDB connection failed"
- Verifica que la URI de MongoDB sea correcta
- Comprueba que el usuario y contraseña sean correctos
- Asegúrate de que tu IP está en la whitelist de MongoDB Atlas

### CORS Errors
- El backend está configurado con CORS habilitado
- Si aún tienes problemas, verifica que el frontend accede a `http://localhost:5000`

### El frontend no se conecta al backend
- Asegúrate de que el backend está corriendo en `http://localhost:5000`
- Verifica la URL en `script.js`: `const API_URL = 'http://localhost:5000/api'`

## 📝 Notas Importantes

1. **Token JWT**: Se guarda en `localStorage` del navegador
2. **Duración del token**: 7 días
3. **Encriptación**: Las contraseñas se encriptan automáticamente
4. **Validación de email**: Se valida el formato de email en el registro

## 🎓 Próximos Pasos (Opcional)

- Agregar recuperación de contraseña
- Implementar verificación de email
- Agregar actualización de contraseña
- Implementar roles de usuario (admin, usuario regular)
- Agregar autenticación con redes sociales (Google, GitHub)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 👤 Autor

Sistema de Autenticación Completo - 2024
