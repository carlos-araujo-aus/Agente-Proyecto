# 🌱 PlantShop - E-commerce de Plantas

Un moderno e-commerce de plantas desarrollado con React, Vite y Redux Toolkit.

## ✨ Características

- 🛍️ **Carrito de compras** completo con Redux Toolkit
- 🔍 **Búsqueda y filtros** en tiempo real
- ❤️ **Lista de favoritos** persistente
- 📱 **Diseño responsivo** para móviles y desktop
- 🚚 **Cálculo de envío** automático
- 🔔 **Notificaciones toast** interactivas
- 🎨 **Interfaz moderna** con animaciones suaves

## 🚀 Demo en Vivo

Visita la aplicación: [PlantShop Live](https://carlos-araujo-aus.github.io/Agente-Proyecto/)

## 🛠️ Tecnologías

- **React 18** - Biblioteca de UI
- **Vite** - Build tool ultra-rápido
- **Redux Toolkit** - Manejo de estado
- **Lucide React** - Iconos modernos
- **CSS3** - Estilos personalizados

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/carlos-araujo-aus/Agente-Proyecto.git

# Navegar al directorio
cd Agente-Proyecto

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## 🔧 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build para producción
npm run preview  # Vista previa del build
npm run lint     # Linter de código
```

## 🏗️ Arquitectura Redux

### Slices implementados:
- **`cartSlice`** - Gestión del carrito de compras
- **`productsSlice`** - Productos, filtros y búsqueda
- **`userSlice`** - Usuario y lista de favoritos
- **`uiSlice`** - Estado de la interfaz y notificaciones

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── Header.jsx
│   ├── ProductGrid.jsx
│   ├── ProductCard.jsx
│   ├── Cart.jsx
│   ├── FilterSection.jsx
│   └── Toast.jsx
├── store/              # Redux store
│   ├── slices/         # Redux slices
│   ├── hooks.js        # Hooks personalizados
│   └── index.js        # Configuración store
├── data/               # Datos de productos
└── App.jsx             # Componente principal
```

## 🌿 Productos Disponibles

- Monstera Deliciosa
- Ficus Lyrata
- Pothos Golden
- Sansevieria Trifasciata
- Aloe Vera
- Echeveria Elegans
- Calathea Orbifolia
- Cactus Barrel
- Philodendron Heartleaf

## 🚀 Deploy

El proyecto se despliega automáticamente en GitHub Pages mediante GitHub Actions cuando se hace push a la rama `main`.

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la [Licencia MIT](LICENSE).

## 👨‍💻 Autor

**Carlos Araujo**
- GitHub: [@carlos-araujo-aus](https://github.com/carlos-araujo-aus)

---

⭐ ¡Si te gusta este proyecto, dale una estrella en GitHub!

---
🚀 **Deployed successfully on GitHub Pages!**
