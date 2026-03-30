# 🔐 Sistema de Autenticación JWT - Ejercicio E3-M8

Este proyecto es una implementación completa de un flujo de **Registro y Autenticación** de usuarios utilizando **Node.js**, **Express** y **JSON Web Tokens (JWT)**. Incluye seguridad en el manejo de contraseñas y una interfaz moderna diseñada con **Tailwind CSS**.

## 🚀 Características
- **Registro de Usuarios**: Validación de duplicados y almacenamiento seguro.
- **Seguridad con Bcrypt**: Las contraseñas se guardan mediante hashing (no en texto plano).
- **Autenticación JWT**: Generación de tokens con tiempo de expiración (1 hora).
- **Rutas Protegidas**: Middleware personalizado para validar el acceso a datos sensibles.
- **Frontend Moderno**: Interfaz responsiva usando Tailwind CSS y manejo de estado en `localStorage`.

## 🛠️ Tecnologías Utilizadas
- **Backend**: Node.js, Express.
- **Seguridad**: Bcryptjs, Jsonwebtoken.
- **Frontend**: HTML5, JavaScript (Fetch API), Tailwind CSS (CDN).