# ⚡ INICIO RÁPIDO - BACKEND SPRING BOOT

## 🎯 Para: Tu Hermano (Desarrollador Backend)

Este es un resumen ejecutivo para empezar rápidamente. Para detalles completos, lee `BACKEND_SPRING_BOOT_GUIA_COMPLETA.md`.

---

## 📋 QUÉ VAS A HACER

Crear un backend en Spring Boot que sirva datos de productos e inventario mediante una API REST.

**Tiempo estimado:** 2-4 horas  
**Dificultad:** Principiante-Intermedio  
**Requisitos:** Java 17+, conocimientos básicos de Spring Boot

---

## 🚀 PASOS RÁPIDOS

### 1️⃣ Crear Proyecto (15 min)

1. Ve a https://start.spring.io/
2. Configura:
   - Project: **Maven**
   - Language: **Java**
   - Spring Boot: **3.2.x**
   - Group: **com.cafeteria**
   - Artifact: **pos-backend**
   - Java: **17**

3. Agrega dependencias:
   - Spring Web
   - Spring Boot DevTools
   - Lombok

4. Descarga y descomprime el proyecto

### 2️⃣ Configurar CORS (10 min)

Crea: `src/main/java/com/cafeteria/pos/config/CorsConfig.java`

```java
package com.cafeteria.pos.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;
import java.util.Arrays;

@Configuration
public class CorsConfig {
    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowCredentials(true);
        config.setAllowedOrigins(Arrays.asList("http://localhost:5173"));
        config.addAllowedHeader("*");
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE"));
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return new CorsFilter(source);
    }
}
```

### 3️⃣ Crear Modelos (20 min)

**Product.java, ProductVariant.java, Category.java, RawMaterial.java**

Ver código completo en `BACKEND_SPRING_BOOT_GUIA_COMPLETA.md` → Tarea 2 y 3

### 4️⃣ Crear Servicios (30 min)

**ProductService.java, InventoryService.java**

Ver código completo en `BACKEND_SPRING_BOOT_GUIA_COMPLETA.md` → Tarea 2 y 3

### 5️⃣ Crear Controladores (30 min)

**ProductController.java, InventoryController.java**

Ver código completo en `BACKEND_SPRING_BOOT_GUIA_COMPLETA.md` → Tarea 2 y 3

### 6️⃣ Probar (15 min)

```bash
# Iniciar el servidor
./mvnw spring-boot:run

# En otra terminal, probar endpoints
curl http://localhost:8080/api/products
curl http://localhost:8080/api/inventory/raw-materials
```

---

## 📁 ESTRUCTURA FINAL

```
pos-backend/
└── src/main/java/com/cafeteria/pos/
    ├── config/
    │   └── CorsConfig.java
    ├── controller/
    │   ├── ProductController.java
    │   └── InventoryController.java
    ├── service/
    │   ├── ProductService.java
    │   └── InventoryService.java
    ├── model/
    │   ├── Product.java
    │   ├── ProductVariant.java
    │   ├── Category.java
    │   └── RawMaterial.java
    └── PosBackendApplication.java
```

---

## ✅ ENDPOINTS A IMPLEMENTAR

### Productos
```
✅ GET  /api/products                    # Todos los productos
✅ GET  /api/products/{id}               # Un producto
✅ GET  /api/products/categories         # Todas las categorías
✅ GET  /api/products/categories/{id}    # Una categoría
```

### Inventario
```
✅ GET  /api/inventory/raw-materials                  # Todos los insumos
✅ GET  /api/inventory/raw-materials/{id}             # Un insumo
✅ GET  /api/inventory/raw-materials/low-stock        # Stock bajo
✅ GET  /api/inventory/raw-materials/category/{cat}   # Por categoría
```

---

## 🧪 CÓMO PROBAR

### Opción 1: Con curl
```bash
curl http://localhost:8080/api/products
curl http://localhost:8080/api/inventory/raw-materials
```

### Opción 2: Con Postman
1. Abre Postman
2. Crea una request GET
3. URL: `http://localhost:8080/api/products`
4. Send

### Opción 3: Con el Frontend
1. Inicia el backend: `./mvnw spring-boot:run`
2. Tu hermano inicia el frontend: `npm run dev`
3. Abre http://localhost:5173
4. Los datos deben venir del backend

---

## 🐛 PROBLEMAS COMUNES

### Error: Puerto 8080 en uso
```bash
# Cambiar puerto en application.properties
server.port=8081
```

### Error: CORS
Verifica que `CorsConfig.java` esté creado correctamente.

### Error: Lombok no funciona
1. Instala el plugin de Lombok en tu IDE
2. Habilita "Annotation Processing" en settings

---

## 📚 RECURSOS

- **Guía completa:** `BACKEND_SPRING_BOOT_GUIA_COMPLETA.md`
- **Integración:** `INTEGRACION_BACKEND_FRONTEND.md`
- **Resumen:** `README_INTEGRACION.md`

---

## 🎯 OBJETIVOS DE APRENDIZAJE

Al completar estas tareas aprenderás:

✅ Crear un proyecto Spring Boot desde cero  
✅ Configurar CORS para APIs  
✅ Crear modelos con Lombok  
✅ Implementar servicios con lógica de negocio  
✅ Crear controladores REST  
✅ Manejar peticiones GET  
✅ Retornar JSON desde Spring Boot  
✅ Probar APIs con curl/Postman  

---

## 🚀 SIGUIENTE NIVEL

Una vez domines los GET, podrás:

1. Implementar POST, PUT, DELETE
2. Conectar a base de datos (JPA + MySQL)
3. Agregar validaciones
4. Implementar Spring Security
5. Crear tests unitarios

---

## 💡 TIPS

1. **Lee el código antes de copiar**: Entiende qué hace cada línea
2. **Prueba después de cada paso**: No esperes al final
3. **Usa el debugger**: Coloca breakpoints para entender el flujo
4. **Consulta la documentación**: Spring Boot tiene excelente docs
5. **Pregunta si tienes dudas**: Es mejor preguntar que quedarse atascado

---

## ✨ ¡ÉXITO!

Cuando termines:
- ✅ Tendrás un backend funcional
- ✅ Habrás aprendido Controllers y Services
- ✅ Entenderás cómo funciona una API REST
- ✅ Estarás listo para features más avanzadas

---

**¡Mucha suerte! 🚀**

Si tienes dudas, revisa la guía completa o pregunta a tu hermano (el del frontend 😄).
