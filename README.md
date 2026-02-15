# 💜 To-Do List - Lista de Tareas Interactiva

Una aplicación de lista de tareas moderna y funcional con diseño en tonos morados y persistencia de datos.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📋 Descripción

Aplicación web de lista de tareas con diseño moderno, funcionalidad completa y persistencia de datos usando localStorage del navegador.

## ✨ Características Principales

### Funcionalidades:
- ✅ **Agregar tareas** - Crea nuevas tareas rápidamente
- ✓ **Marcar como completadas** - Click para completar/descompletar
- 🗑️ **Eliminar tareas** - Borra tareas individuales
- 🔍 **Filtros inteligentes** - Muestra todas, activas o completadas
- 📊 **Contadores dinámicos** - Ve cuántas tareas tienes en cada estado
- 💾 **Persistencia de datos** - Tus tareas se guardan automáticamente
- 🧹 **Limpiar completadas** - Elimina todas las tareas completadas de una vez

### Características técnicas:
- 💜 **Diseño morado elegante** - Tema consistente con gradientes
- 📱 **Responsive design** - Perfecto en móvil, tablet y desktop
- ⌨️ **Atajos de teclado** - Navega más rápido
- ✨ **Animaciones suaves** - Transiciones fluidas
- 🎨 **UI moderna** - Glassmorphism y efectos visuales
- 🔒 **Sin dependencias** - JavaScript vanilla puro
- 💨 **Rápido y ligero** - Carga instantánea

## 🎮 Cómo usar

### Operaciones básicas:

1. **Agregar tarea:**
   - Escribe en el campo de texto
   - Click en "Agregar" o presiona Enter

2. **Completar tarea:**
   - Click en el círculo a la izquierda de la tarea

3. **Eliminar tarea:**
   - Click en el ícono de papelera 🗑️

4. **Filtrar tareas:**
   - Click en "Todas", "Activas" o "Completadas"

5. **Limpiar completadas:**
   - Click en "Limpiar completadas" (abajo a la derecha)

### Atajos de teclado ⌨️:

- **Enter** - Agregar nueva tarea
- **Ctrl/Cmd + K** - Focus en el campo de texto
- **Escape** - Limpiar el campo de texto

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Diseño con Flexbox, Grid y animaciones
- **JavaScript ES6+** - Lógica con programación funcional
- **LocalStorage API** - Persistencia de datos

## 📁 Estructura del Proyecto

```
todo-list-purple/
├── index.html          # Estructura HTML
├── styles.css          # Estilos con tema morado
├── script.js           # Lógica de la aplicación
└── README.md           # Documentación
```

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| Morado Primario | `#7c3aed` | Botones y acentos principales |
| Morado Secundario | `#a78bfa` | Gradientes y efectos |
| Morado Oscuro | `#5b21b6` | Fondos profundos |
| Morado Claro | `#c4b5fd` | Textos y highlights |
| Morado Accent | `#d8b4fe` | Detalles sutiles |

## 💻 Instalación

1. **Clona o descarga** este repositorio
2. Abre `index.html` en tu navegador
3. ¡Empieza a organizar tus tareas!

No requiere instalación de dependencias, servidor ni configuración.

## 🎯 Características del Código

### localStorage - Persistencia de datos:
```javascript
function saveTasksToStorage() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

function loadTasksFromStorage() {
    const stored = localStorage.getItem('todoTasks');
    if (stored) {
        tasks = JSON.parse(stored);
    }
}
```

### Filtrado dinámico:
```javascript
function filterTasks() {
    switch (currentFilter) {
        case 'active':
            return tasks.filter(t => !t.completed);
        case 'completed':
            return tasks.filter(t => t.completed);
        default:
            return tasks;
    }
}
```

### Validación de entrada:
- Prevención de tareas vacías
- Escape de HTML para seguridad
- Límite de 100 caracteres

## 📱 Responsive Design

Optimizado para:
- 📱 Móviles (320px+)
- 📱 Tablets (600px+)
- 💻 Desktop (1024px+)

## 🌐 Despliegue

Puedes desplegar esta aplicación gratis en:

1. **GitHub Pages**
   ```bash
   # Sube a GitHub
   # Activa Pages en Settings
   ```

2. **Netlify** o **Vercel**
   - Deploy con un click

## 🔧 Funcionalidades Técnicas

### Manejo del DOM:
- Creación dinámica de elementos
- Event delegation para mejor rendimiento
- Actualización reactiva de la UI

### Gestión de estado:
- Array de objetos para tareas
- Filtros en tiempo real
- Contadores automáticos

### Animaciones:
- Entrada de tareas (slideIn)
- Salida de tareas (slideOut)
- Checkmark animado
- Notificaciones toast

## 🚀 Mejoras Futuras

Ideas para expandir:

- [ ] Drag & drop para reordenar
- [ ] Categorías/etiquetas
- [ ] Fechas de vencimiento
- [ ] Prioridades (alta, media, baja)
- [ ] Modo oscuro/claro
- [ ] Sincronización en la nube
- [ ] Recordatorios
- [ ] Estadísticas de productividad
- [ ] Exportar/importar tareas

## 🐛 Solución de Problemas

**Las tareas no se guardan:**
- Verifica que localStorage esté habilitado
- Revisa la consola (F12) para errores

**Los filtros no funcionan:**
- Asegúrate de que script.js esté correctamente vinculado
- Verifica que no haya errores en la consola

**Diseño roto:**
- Confirma que styles.css esté en la misma carpeta
- Limpia la caché del navegador

## 📊 Datos Técnicos

- **Tamaño:** ~15KB (sin comprimir)
- **Tiempo de carga:** < 100ms
- **Compatibilidad:** Todos los navegadores modernos
- **Dependencias:** 0
- **Licencia:** Código abierto

## 💡 Aprendizajes del Proyecto

Este proyecto demuestra:
- ✅ Manipulación avanzada del DOM
- ✅ Manejo de eventos
- ✅ localStorage API
- ✅ Filtrado y búsqueda de datos
- ✅ Diseño responsive
- ✅ Animaciones CSS
- ✅ Gestión de estado en JavaScript vanilla

## 📝 Licencia

Este proyecto es de código abierto y está disponible para uso personal y educativo.

## 👤 Autor

**Dai Pedrique**

- GitHub: [@Dai-Pedrique](https://github.com/Dai-Pedrique)
- Email: dai308pro@gmail.com

## 🤝 Contribuciones

¿Encontraste un bug o tienes ideas?

1. Abre un Issue
2. Propón mejoras
3. Haz un Pull Request

## 💜 Inspiración

Diseñado con atención al detalle y amor por el código limpio.

---

**¡Mantente organizado y productivo! 💜✨**

*Proyecto #3 del portfolio de Dai Pedrique*
