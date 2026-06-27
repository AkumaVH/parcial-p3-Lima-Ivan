# Parcial P3 - Módulo de Registro e Inicio de Sesión

## Descripción del proyecto

Este proyecto es un módulo web de **Registro** e **Inicio de Sesión** desarrollado como trabajo práctico de Programación 3. Permite crear cuentas de usuario con validaciones completas y autenticarse contra los datos almacenados localmente en el navegador.

La aplicación simula una petición al servidor con una demora de 1 segundo, mostrando el estado "Cargando..." mientras procesa el registro o el login.

## Tecnologías utilizadas

- **HTML5** — Estructura semántica de la interfaz.
- **CSS3** — Estilos, Flexbox y diseño responsive.
- **JavaScript (Vanilla JS)** — Lógica, validaciones, manipulación del DOM y LocalStorage.

No se utilizan frameworks, librerías externas ni backend.

## Funcionalidades

### Registro
- Campos: nombre y apellido, email, contraseña, confirmación de contraseña, fecha de nacimiento y aceptación de términos.
- Validación de campos obligatorios.
- Validación de formato de email.
- Contraseña mínima de 8 caracteres con al menos un número.
- Confirmación de contraseña coincidente.
- Verificación de mayoría de edad (18 años).
- No permite emails duplicados.
- Mensajes de error debajo de cada campo.

### Login
- Campos: email y contraseña.
- Verificación de usuario existente.
- Verificación de contraseña correcta.
- Mensajes de éxito o error en pantalla.

### General
- Cambio entre formularios de Login y Registro sin recargar la página.
- Almacenamiento de usuarios en LocalStorage como arreglo de objetos.
- Simulación de servidor con `fakeRequest` y `async/await`.
- Indicador "Cargando..." durante el procesamiento.

## Cómo ejecutarlo

1. Descargar o clonar la carpeta `parcial-p3`.
2. Abrir el archivo `index.html` directamente en cualquier navegador moderno (Chrome, Firefox, Edge, etc.).
3. No requiere instalación ni servidor.

## Usuario de prueba

Para probar el login, primero debe registrarse un usuario. Como referencia, puede usar estos datos:

| Campo              | Valor                  |
|--------------------|------------------------|
| Nombre y apellido  | Juan Pérez             |
| Email              | juan.perez@email.com   |
| Contraseña         | password123            |
| Confirmar contraseña | password123          |
| Fecha de nacimiento | 15/03/1995 (o cualquier fecha que indique mayor de 18 años) |
| Términos           | ✓ Aceptado             |

Luego inicie sesión con el email `juan.perez@email.com` y la contraseña `password123`.

## Estructura del proyecto

```
parcial-p3/
│── index.html      # Estructura HTML de la interfaz
│── styles.css      # Estilos y diseño responsive
│── app.js          # Lógica, validaciones y LocalStorage
│── README.md       # Documentación del proyecto
```

## Diagrama de flujo

### 1. Flujo general de la aplicación

```mermaid
flowchart TD
    A([Abrir index.html]) --> B[Cargar app.js e inicializar]
    B --> C[Mostrar formulario de Login]
    C --> D{Usuario elige acción}

    D -->|Clic en Registrarse| E[preventDefault]
    E --> F[mostrarRegistro]
    F --> G[Cambiar classList: ocultar Login / mostrar Registro]
    G --> H[Limpiar errores y resetear formularios]
    H --> I[Formulario de Registro visible]

    D -->|Clic en Iniciar sesión| J[preventDefault]
    J --> K[mostrarLogin]
    K --> L[Cambiar classList: ocultar Registro / mostrar Login]
    L --> M[Limpiar errores y resetear formularios]
    M --> C

    I --> N{Envía formulario}
    C --> O{Envía formulario}

    N -->|Submit Registro| P[[registrarUsuario async]]
    O -->|Submit Login| Q[[iniciarSesion async]]
```

### 2. Flujo de registro

```mermaid
flowchart TD
    A([Submit formulario Registro]) --> B[preventDefault]
    B --> C[limpiarErrores y mostrarMensaje vacío]
    C --> D{validarFormularioRegistro}

    D -->|Nombre vacío| E1[Error debajo del campo]
    D -->|Email vacío / inválido / duplicado| E2[validarEmail / emailExiste]
    D -->|Contraseña inválida| E3[validarPassword: mín. 8 chars y 1 número]
    D -->|Confirmación distinta| E4[Error debajo del campo]
    D -->|Fecha vacía / menor de 18| E5[esMayorEdad]
    D -->|Términos no aceptados| E6[Error debajo del campo]

    E1 --> F([Fin: corregir datos])
    E2 --> F
    E3 --> F
    E4 --> F
    E5 --> F
    E6 --> F

    D -->|Todos los datos válidos| G[Crear objeto nuevoUsuario]
    G --> H[Botón: Cargando...]
    H --> I[await fakeRequest - 1 seg]
    I --> J[obtenerUsuarios desde LocalStorage]
    J --> K[Agregar usuario al arreglo]
    K --> L[guardarUsuarios en LocalStorage]
    L --> M[Restaurar botón Registrarse]
    M --> N[mostrarMensaje: Registro exitoso]
    N --> O[Reset y limpiarErrores]
    O --> P[Esperar 1.5 seg]
    P --> Q[mostrarLogin]
    Q --> R([Fin: listo para iniciar sesión])
```

### 3. Flujo de inicio de sesión

```mermaid
flowchart TD
    A([Submit formulario Login]) --> B[preventDefault]
    B --> C[limpiarErrores y mostrarMensaje vacío]
    C --> D{validarFormularioLogin}

    D -->|Email vacío o inválido| E1[validarEmail + error en DOM]
    D -->|Contraseña vacía| E2[Error debajo del campo]
    E1 --> F([Fin: corregir datos])
    E2 --> F

    D -->|Datos del formulario válidos| G[Botón: Cargando...]
    G --> H[await fakeRequest - 1 seg]
    H --> I[obtenerUsuarios desde LocalStorage]
    I --> J{¿Existe el email?}

    J -->|No| K[mostrarMensaje error global]
    K --> L[Error: Usuario no encontrado]
    L --> M([Fin: registro requerido])

    J -->|Sí| N{¿Contraseña correcta?}

    N -->|No| O[mostrarMensaje: contraseña incorrecta]
    O --> P[Error debajo del campo contraseña]
    P --> Q([Fin: reintentar])

    N -->|Sí| R[mostrarMensaje: Bienvenido + nombre]
    R --> S[limpiarErrores del formulario]
    S --> T([Fin: sesión iniciada])
```

### 4. Flujo de datos en LocalStorage

```mermaid
flowchart LR
    A[localStorage] --> B{¿Existe parcial_p3_usuarios?}
    B -->|No| C[Retornar arreglo vacío]
    B -->|Sí| D[JSON.parse]
    D --> E[Arreglo de objetos usuario]

    E --> F["{ nombre, email, password, fechaNacimiento }"]

    G[Registro exitoso] --> H[push al arreglo]
    H --> I[JSON.stringify]
    I --> A

    J[Login] --> K[find por email]
    K --> E
```

> **Nota:** Los diagramas utilizan sintaxis Mermaid. Se visualizan correctamente en GitHub, GitLab y editores compatibles. Si se abre el README en un visor sin soporte Mermaid, copiar el código en [mermaid.live](https://mermaid.live) para verlos renderizados.

