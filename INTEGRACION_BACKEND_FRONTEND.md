# 🔗 INTEGRACIÓN BACKEND-FRONTEND
## Sistema POS Restaurante

Este documento explica cómo se integran el frontend (React + TypeScript) con el backend (Spring Boot).

---

## 📋 TABLA DE CONTENIDOS
1. [Arquitectura de la Integración](#arquitectura)
2. [Configuración del Frontend](#configuracion-frontend)
3. [Cómo Funciona](#como-funciona)
4. [Cómo Probar](#como-probar)
5. [Solución de Problemas](#troubleshooting)

---

<a name="arquitectura"></a>
## 🏗️ ARQUITECTURA DE LA INTEGRACIÓN

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐      ┌──────────────┐                    │
│  │   Products   │      │  Inventory   │   (Páginas)        │
│  │     Page     │      │     Page     │                    │
│  └──────┬───────┘      └──────┬───────┘                    │
│         │                     │                             │
│         └─────────┬───────────┘                             │
│                   │                                         │
│         ┌─────────▼──────────┐                             │
│         │   Zustand Stores   │  (Estado Global)            │
│         │  - useProductStore │                             │
│         │  - useInventoryStore│                            │
│         └─────────┬──────────┘                             │
│                   │                                         │
│         ┌─────────▼──────────┐                             │
│         │     Services       │  (Lógica de API)            │
│         │  - productService  │                             │
│         │  - inventoryService│                             │
│         └─────────┬──────────┘                             │
│                   │                                         │
│         ┌─────────▼──────────┐                             │
│         │    API Client      │  (Cliente HTTP)             │
│         │  - GET, POST, PUT  │                             │
│         │  - Error Handling  │                             │
│         └─────────┬──────────┘                             │
│                   │                                         │
└───────────────────┼─────────────────────────────────────────┘
                    │
                    │ HTTP Requests
                    │ (JSON)
                    │
┌───────────────────▼─────────────────────────────────────────┐
│                    BACKEND (Spring Boot)                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────┐      ┌──────────────────┐           │
│  │ ProductController│      │InventoryController│           │
│  │  /api/products   │      │  /api/inventory   │           │
│  └────────┬─────────┘      └────────┬──────────┘           │
│           │                         │                       │
│  ┌────────▼─────────┐      ┌────────▼──────────┐          │
│  │ ProductService   │      │InventoryService   │          │
│  │ (Lógica Negocio) │      │ (Lógica Negocio)  │          │
│  └────────┬─────────┘      └────────┬──────────┘          │
│           │                         │                       │
│  ┌────────▼─────────────────────────▼──────────┐          │
│  │          Fake Data (Por ahora)               │          │
│  │     (Más adelante: Base de Datos)            │          │
│  └──────────────────────────────────────────────┘          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

<a name="configuracion-frontend"></a>
## ⚙️ CONFIGURACIÓN DEL FRONTEND

### 1. Variables de Entorno

El archivo `.env` en la raíz del proyecto frontend contiene:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_API_TIMEOUT=10000
VITE_ENV=development
```

**Importante:** Si el backend corre en otro puerto, actualiza `VITE_API_BASE_URL`.

### 2. Estructura de Archivos Creados

```
src/
├── config/
│   └── api.config.ts          # Configuración de endpoints
├── lib/
│   └── api-client.ts          # Cliente HTTP centralizado
├── services/
│   ├── product.service.ts     # Servicio de productos
│   └── inventory.service.ts   # Servicio de inventario
└── store/
    ├── useProductStore.ts     # ✅ Actualizado para usar API
    ├── useInventoryStore.ts   # ✅ Actualizado para usar API
    └── useCategoryStore.ts    # ✅ Actualizado para usar API
```

### 3. Características Implementadas

#### ✅ Cliente HTTP Profesional (`api-client.ts`)
- **Timeout configurable**: Evita peticiones colgadas
- **Manejo de errores centralizado**: Errores consistentes en toda la app
- **Retry logic**: Reintentos automáticos (opcional)
- **Request/Response interceptors**: Para agregar headers, tokens, etc.

#### ✅ Servicios API
- **Separación de responsabilidades**: Cada módulo tiene su servicio
- **Tipado fuerte**: TypeScript para seguridad de tipos
- **Transformación de datos**: Convierte respuestas del backend al formato del frontend

#### ✅ Stores con API
- **Carga automática**: Los datos se cargan al montar los componentes
- **Fallback a mock data**: Si el backend no está disponible, usa datos locales
- **Estados de carga**: `isLoading` y `error` para UX mejorada

---

<a name="como-funciona"></a>
## 🔄 CÓMO FUNCIONA

### Flujo de Carga de Productos

1. **Usuario abre la página de Productos**
   ```tsx
   // Products.tsx
   useEffect(() => {
     fetchProducts();
     fetchCategories();
   }, []);
   ```

2. **Store llama al servicio**
   ```typescript
   // useProductStore.ts
   fetchProducts: async () => {
     const products = await productService.getAllProducts();
     set({ products });
   }
   ```

3. **Servicio hace la petición HTTP**
   ```typescript
   // product.service.ts
   async getAllProducts() {
     return await apiClient.get('/products');
   }
   ```

4. **API Client ejecuta fetch**
   ```typescript
   // api-client.ts
   async get(endpoint) {
     const response = await fetch(baseURL + endpoint);
     return await response.json();
   }
   ```

5. **Backend responde con JSON**
   ```json
   [
     {
       "id": "1",
       "name": "Café Americano",
       "variants": [...]
     }
   ]
   ```

6. **Datos se actualizan en el store y la UI se re-renderiza**

### Manejo de Errores

Si el backend no está disponible:

```typescript
try {
  const products = await productService.getAllProducts();
  set({ products });
} catch (error) {
  console.error('Error:', error);
  // Fallback a datos mock
  set({ products: mockProducts });
}
```

---

<a name="como-probar"></a>
## 🧪 CÓMO PROBAR LA INTEGRACIÓN

### Escenario 1: Backend Funcionando ✅

1. **Iniciar el backend (Spring Boot)**
   ```bash
   cd pos-backend
   ./mvnw spring-boot:run
   ```
   
   Verifica que esté corriendo en: http://localhost:8080

2. **Iniciar el frontend (React)**
   ```bash
   cd pos-restaurant
   npm run dev
   ```
   
   Abre: http://localhost:5173

3. **Verificar en la consola del navegador**
   - Abre DevTools (F12)
   - Ve a la pestaña "Network"
   - Deberías ver peticiones a `http://localhost:8080/api/products`
   - Status: 200 OK

4. **Verificar en la UI**
   - Los productos se cargan desde el backend
   - Aparece brevemente "Cargando productos..."
   - Los datos mostrados coinciden con los del backend

### Escenario 2: Backend NO Disponible ⚠️

1. **NO iniciar el backend**

2. **Iniciar solo el frontend**
   ```bash
   npm run dev
   ```

3. **Verificar comportamiento**
   - En la consola verás: `Error fetching products: Error de conexión con el servidor`
   - La app sigue funcionando con datos mock (fallback)
   - Los usuarios pueden seguir navegando

### Escenario 3: Probar Endpoints Específicos

Usa curl o Postman para probar los endpoints:

```bash
# Obtener todos los productos
curl http://localhost:8080/api/products

# Obtener un producto específico
curl http://localhost:8080/api/products/1

# Obtener categorías
curl http://localhost:8080/api/products/categories

# Obtener insumos
curl http://localhost:8080/api/inventory/raw-materials

# Obtener insumos con stock bajo
curl http://localhost:8080/api/inventory/raw-materials/low-stock
```

---

<a name="troubleshooting"></a>
## 🔧 SOLUCIÓN DE PROBLEMAS

### Error: CORS Policy

**Síntoma:**
```
Access to fetch at 'http://localhost:8080/api/products' from origin 
'http://localhost:5173' has been blocked by CORS policy
```

**Solución:**
Verifica que el backend tenga configurado CORS correctamente en `CorsConfig.java`:
```java
config.setAllowedOrigins(Arrays.asList("http://localhost:5173"));
```

### Error: Connection Refused

**Síntoma:**
```
Error de conexión con el servidor
```

**Solución:**
1. Verifica que el backend esté corriendo: `curl http://localhost:8080/api/products`
2. Verifica el puerto en `.env`: `VITE_API_BASE_URL=http://localhost:8080/api`
3. Reinicia el frontend después de cambiar `.env`

### Error: 404 Not Found

**Síntoma:**
```
Error 404: Not Found
```

**Solución:**
1. Verifica que las rutas en `api.config.ts` coincidan con las del backend
2. Verifica que los controladores del backend tengan las rutas correctas:
   ```java
   @GetMapping("/products")  // ✅ Correcto
   @GetMapping("products")   // ❌ Incorrecto (falta /)
   ```

### Los Datos No Se Actualizan

**Solución:**
1. Abre DevTools → Network
2. Verifica que se estén haciendo las peticiones
3. Si no se hacen peticiones, verifica que `fetchProducts()` se llame en `useEffect`
4. Limpia el localStorage: `localStorage.clear()` y recarga la página

### Datos Mock en Lugar de API

**Síntoma:**
Los datos mostrados son siempre los mismos (mock data).

**Solución:**
1. Verifica en Network que las peticiones se hagan
2. Si las peticiones fallan, se usa fallback automático
3. Revisa la consola para ver errores
4. Asegúrate de que el backend esté corriendo

---

## 📊 ENDPOINTS DISPONIBLES

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/products` | Obtener todos los productos |
| GET | `/api/products/{id}` | Obtener un producto |
| GET | `/api/products/categories` | Obtener categorías |
| GET | `/api/products/categories/{id}` | Obtener una categoría |

### Inventario

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/inventory/raw-materials` | Obtener todos los insumos |
| GET | `/api/inventory/raw-materials/{id}` | Obtener un insumo |
| GET | `/api/inventory/raw-materials/low-stock` | Insumos con stock bajo |
| GET | `/api/inventory/raw-materials/category/{cat}` | Insumos por categoría |

---

## 🎯 PRÓXIMOS PASOS

Una vez que tu hermano complete las tareas del backend:

1. **Probar la integración completa**
   - Iniciar backend y frontend
   - Verificar que los datos fluyan correctamente

2. **Implementar POST, PUT, DELETE**
   - Crear productos desde el frontend
   - Actualizar productos existentes
   - Eliminar productos

3. **Conectar a base de datos**
   - Agregar JPA/Hibernate
   - Configurar MySQL/PostgreSQL
   - Los datos serán persistentes

4. **Agregar autenticación**
   - Spring Security
   - JWT tokens
   - Login/Logout

---

## 📞 SOPORTE

Si tienes problemas:

1. **Revisa la consola del navegador** (F12)
2. **Revisa los logs del backend** (terminal donde corre Spring Boot)
3. **Verifica que ambos servicios estén corriendo**
4. **Usa las herramientas de debugging** (Network tab, React DevTools)

---

## ✅ CHECKLIST DE VERIFICACIÓN

- [ ] Backend corriendo en puerto 8080
- [ ] Frontend corriendo en puerto 5173
- [ ] Archivo `.env` configurado correctamente
- [ ] CORS configurado en el backend
- [ ] Peticiones HTTP visibles en Network tab
- [ ] Datos cargándose desde el backend
- [ ] Fallback a mock data funcionando si backend no disponible
- [ ] No hay errores en la consola del navegador
- [ ] No hay errores en los logs del backend
