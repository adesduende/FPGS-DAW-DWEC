# FPGS-DAW-DWEC 🦷

Sistema de gestión de citas para una clínica dental desarrollado con JavaScript vanilla. Este proyecto forma parte del trabajo práctico de la asignatura de Desarrollo Web en Entorno Cliente. 

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

## 📋 Descripción

**avanteDent** es una aplicación web para la gestión de citas odontológicas que permite: 
- ✅ Programar nuevas citas con fecha y hora
- ✅ Registrar información completa del paciente
- ✅ Validar datos del formulario en tiempo real
- ✅ Almacenar datos persistentes con LocalStorage
- ✅ Editar y eliminar citas existentes
- ✅ Visualizar todas las citas en una tabla organizada

## 🚀 Características

### Gestión de Citas
- **Formulario desplegable** con animaciones suaves
- **Validación de datos** en tiempo real para todos los campos
- **Campos obligatorios**:  fecha, hora, nombre, apellidos, DNI, teléfono y fecha de nacimiento
- **Observaciones opcionales** con contador de caracteres (máx.  60)

### Almacenamiento
- Persistencia de datos mediante **LocalStorage**
- Estado del formulario recordado entre sesiones
- Generación automática de IDs únicos con `crypto.randomUUID()`

### Interfaz
- Diseño responsive
- Tabla de citas con todas las operaciones CRUD
- Iconos y emojis para mejorar la UX
- Footer informativo con datos de contacto de la clínica

## 📁 Estructura del Proyecto

```
FPGS-DAW-DWEC/
├── index.html              # Página principal
├── css/
│   └── index.css          # Estilos de la aplicación
├── js/
│   ├── index.js           # Punto de entrada y lógica principal
│   ├── hooks.js           # Funciones de validación y manejo de datos
│   ├── schedule. js        # Clase Schedule para modelar citas
│   └── utils.js           # Utilidades (toggle, localStorage config)
├── images/
│   ├── logo.png           # Logo de avanteDent
│   ├── favicon.ico        # Icono de la página
│   └── menugrid.svg       # Icono del menú desplegable
└── fonts/                  # Fuentes personalizadas
```

## 🔧 Instalación y Uso

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- No requiere instalación de dependencias

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/adesduende/FPGS-DAW-DWEC.git
   ```

2. **Navegar al directorio del proyecto**
   ```bash
   cd FPGS-DAW-DWEC
   ```

3. **Abrir en el navegador**
   - Opción 1: Usa un servidor local (recomendado):
     ```bash
     # Con Python 3
     python -m http.server 8000
     
     # Con Node.js (http-server)
     npx http-server
     ```
   - Accede a `http://localhost:8000`

## 💡 Cómo Usar la Aplicación

### Crear una Nueva Cita

1. Haz clic en el **icono de menú** (☰) para desplegar el formulario
2. Completa todos los campos obligatorios: 
   - **Fecha** de la cita 📅
   - **Hora** de la cita 🕐
   - **Nombre** del paciente
   - **Apellidos** del paciente
   - **DNI** (formato español)
   - **Teléfono**
   - **Fecha de nacimiento**
3. (Opcional) Añade observaciones
4. Haz clic en **Submit**
5. La cita aparecerá en la tabla inferior

### Editar una Cita

1. Localiza la cita en la tabla
2. Haz clic en el botón de **editar** (✏️)
3. El formulario se desplegará con los datos precargados
4. Modifica los campos necesarios
5. Haz clic en **Submit** para guardar los cambios

### Eliminar una Cita

1. Localiza la cita en la tabla
2. Haz clic en el botón de **eliminar** (🗑️)
3. La cita se eliminará de la tabla y del LocalStorage

### Limpiar el Formulario

- Haz clic en el botón **Clear** para vaciar todos los campos

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos y animaciones
- **JavaScript ES6+** - Lógica de la aplicación
  - Módulos ES6 (`import`/`export`)
  - Clases
  - Arrow functions
  - Eventos personalizados
  - LocalStorage API
  - Crypto API

## 📦 Módulos JavaScript

### `schedule.js`
Define la clase `Schedule` que representa una cita con todos sus datos. 

### `hooks.js`
Funciones principales: 
- `GetFormData()` - Validación y recuperación de datos del formulario
- `RestoreFormData()` - Limpieza del formulario
- `SaveDataToLocalStorage()` - Persistencia de datos
- `GetDataFromLocalStorage()` - Recuperación de datos
- `SetDataTable()` - Renderizado de la tabla
- `FillForm()` - Precarga de datos en el formulario

### `utils.js`
Utilidades para:
- `toggleContainer()` - Desplegar/ocultar el formulario
- `loadConfigFromLocalStorage()` - Cargar configuración
- `saveConfigToLocalStorage()` - Guardar configuración

### `index.js`
Punto de entrada que inicializa: 
- Event listeners
- Carga inicial de datos
- Configuración de eventos personalizados

## 🎨 Características de Diseño

- **Paleta de colores profesional** para clínicas dentales
- **Formulario desplegable** con animación suave
- **Validación visual** con mensajes de error
- **Contador de caracteres** en campo de observaciones
- **Diseño responsive** adaptable a diferentes dispositivos
- **Footer informativo** con datos de contacto

## 📝 Validaciones Implementadas

- ✅ Campos obligatorios no vacíos
- ✅ Formato de DNI español
- ✅ Formato de número de teléfono
- ✅ Fechas válidas
- ✅ Horas válidas
- ✅ Máximo de caracteres en observaciones

## 🐛 Solución de Problemas

### Los datos no se guardan
- Verifica que tu navegador permita LocalStorage
- Comprueba la consola del navegador para errores JavaScript

### El formulario no se despliega
- Asegúrate de que los archivos CSS y JavaScript se carguen correctamente
- Verifica la ruta de los archivos en `index.html`

### Errores de módulos ES6
- Usa un servidor local en lugar de abrir directamente el archivo HTML
- Los navegadores modernos restringen los módulos por política de CORS

## 👨‍💻 Autor

**adesduende**  
GitHub: [@adesduende](https://github.com/adesduende)

## 📄 Licencia

Este proyecto es un trabajo académico para el ciclo formativo de Desarrollo de Aplicaciones Web (DAW).

## 🙏 Agradecimientos

Proyecto desarrollado como parte de la asignatura **Desarrollo Web en Entorno Cliente** del ciclo formativo de grado superior de Desarrollo de Aplicaciones Web. 

---

⭐ Si te ha resultado útil este proyecto, ¡no olvides darle una estrella! 
