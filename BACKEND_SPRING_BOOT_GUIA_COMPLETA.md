# 🚀 GUÍA COMPLETA - BACKEND SPRING BOOT
## Sistema POS Restaurante - Productos e Inventario

---

## 📋 ÍNDICE DE TAREAS
1. [Configuración Inicial del Proyecto](#tarea-1)
2. [Endpoints de Productos (GET)](#tarea-2)
3. [Endpoints de Inventario (GET)](#tarea-3)

---

<a name="tarea-1"></a>
## 🎯 TAREA 1: CONFIGURACIÓN INICIAL DEL PROYECTO

### ✨ Objetivo
Crear y configurar un proyecto Spring Boot funcional con CORS habilitado.

### 📝 Pasos

**1. Crear proyecto en Spring Initializr (https://start.spring.io/)**
- Project: Maven
- Language: Java
- Spring Boot: 3.2.x
- Group: com.cafeteria
- Artifact: pos-backend
- Java: 17

**2. Agregar dependencias:**
- Spring Web
- Spring Boot DevTools  
- Lombok

**3. Estructura de carpetas en `src/main/java/com/cafeteria/pos/`:**
```
config/
controller/
service/
model/
PosBackendApplication.java
```

**4. Archivo: `config/CorsConfig.java`**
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
        config.setAllowedOrigins(Arrays.asList("http://localhost:5173", "http://localhost:3000"));
        config.addAllowedHeader("*");
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return new CorsFilter(source);
    }
}
```

**5. Archivo: `src/main/resources/application.properties`**
```properties
server.port=8080
spring.application.name=pos-backend
logging.level.com.cafeteria.pos=DEBUG
spring.jackson.time-zone=America/Mexico_City
```

### ✅ Verificación
- [ ] El proyecto compila sin errores
- [ ] El servidor arranca en puerto 8080
- [ ] No hay errores de CORS al hacer peticiones desde el frontend

---

<a name="tarea-2"></a>
## 🎯 TAREA 2: ENDPOINTS DE PRODUCTOS (GET)

### ✨ Objetivo
Implementar endpoints GET para obtener productos, variantes y categorías con datos simulados.

### 📝 Código Completo

**1. Archivo: `model/Category.java`**
```java
package com.cafeteria.pos.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Category {
    private String id;
    private String name;
    private String description;
    private String parentId;
    private Boolean isActive;
    private Integer displayOrder;
}
```

**2. Archivo: `model/ProductVariant.java`**
```java
package com.cafeteria.pos.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductVariant {
    private String id;
    private String productId;
    private String variantName;
    private String sku;
    private Double price;
    private Double cost;
    private Double taxRate;
    private Boolean isActive;
    private Integer stock;
}
```

**3. Archivo: `model/Product.java`**
```java
package com.cafeteria.pos.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    private String id;
    private String name;
    private String description;
    private String categoryId;
    private String unitOfMeasure;
    private Boolean hasVariants;
    private Boolean isActive;
    private String imageUrl;
    private List<ProductVariant> variants;
    private LocalDateTime createdAt;
}
```

**4. Archivo: `service/ProductService.java`**
```java
package com.cafeteria.pos.service;

import com.cafeteria.pos.model.Category;
import com.cafeteria.pos.model.Product;
import com.cafeteria.pos.model.ProductVariant;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductService {
    private List<Product> products;
    private List<ProductVariant> variants;
    private List<Category> categories;

    public ProductService() {
        initializeFakeData();
    }

    public List<Product> getAllProducts() {
        return products.stream().map(product -> {
            Product p = new Product();
            p.setId(product.getId());
            p.setName(product.getName());
            p.setDescription(product.getDescription());
            p.setCategoryId(product.getCategoryId());
            p.setUnitOfMeasure(product.getUnitOfMeasure());
            p.setHasVariants(product.getHasVariants());
            p.setIsActive(product.getIsActive());
            p.setImageUrl(product.getImageUrl());
            p.setCreatedAt(product.getCreatedAt());
            
            List<ProductVariant> productVariants = variants.stream()
                .filter(v -> v.getProductId().equals(product.getId()))
                .collect(Collectors.toList());
            p.setVariants(productVariants);
            
            return p;
        }).collect(Collectors.toList());
    }

    public Product getProductById(String id) {
        return products.stream()
            .filter(p -> p.getId().equals(id))
            .findFirst()
            .map(product -> {
                Product p = new Product();
                p.setId(product.getId());
                p.setName(product.getName());
                p.setDescription(product.getDescription());
                p.setCategoryId(product.getCategoryId());
                p.setUnitOfMeasure(product.getUnitOfMeasure());
                p.setHasVariants(product.getHasVariants());
                p.setIsActive(product.getIsActive());
                p.setImageUrl(product.getImageUrl());
                p.setCreatedAt(product.getCreatedAt());
                
                List<ProductVariant> productVariants = variants.stream()
                    .filter(v -> v.getProductId().equals(product.getId()))
                    .collect(Collectors.toList());
                p.setVariants(productVariants);
                
                return p;
            })
            .orElse(null);
    }

    public List<Category> getAllCategories() {
        return new ArrayList<>(categories);
    }

    public Category getCategoryById(String id) {
        return categories.stream()
            .filter(c -> c.getId().equals(id))
            .findFirst()
            .orElse(null);
    }

    private void initializeFakeData() {
        categories = new ArrayList<>();
        categories.add(new Category("1", "Bebidas", "Bebidas calientes y frías", null, true, 1));
        categories.add(new Category("2", "Café", "Variedades de café", "1", true, 1));
        categories.add(new Category("3", "Té", "Variedades de té", "1", true, 2));
        categories.add(new Category("4", "Postres", "Postres y dulces", null, true, 2));
        categories.add(new Category("5", "Pasteles", "Pasteles enteros y rebanadas", "4", true, 1));
        categories.add(new Category("6", "Galletas", "Galletas artesanales", "4", true, 2));

        products = new ArrayList<>();
        products.add(new Product("1", "Café Americano", "Café americano preparado con granos selectos", 
            "2", "pieza", true, true, "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400", 
            null, LocalDateTime.now()));
        products.add(new Product("2", "Latte", "Café latte con leche vaporizada", 
            "2", "pieza", true, true, "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400", 
            null, LocalDateTime.now()));
        products.add(new Product("3", "Cappuccino", "Cappuccino con espuma de leche", 
            "2", "pieza", true, true, "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400", 
            null, LocalDateTime.now()));
        products.add(new Product("7", "Pastel de Chocolate", "Delicioso pastel de chocolate", 
            "5", "rebanada", false, true, "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400", 
            null, LocalDateTime.now()));

        variants = new ArrayList<>();
        variants.add(new ProductVariant("v1", "1", "Chico", "CAF-AME-CH", 45.0, 15.0, 0.16, true, 100));
        variants.add(new ProductVariant("v2", "1", "Mediano", "CAF-AME-MD", 55.0, 20.0, 0.16, true, 100));
        variants.add(new ProductVariant("v3", "1", "Grande", "CAF-AME-GR", 65.0, 25.0, 0.16, true, 100));
        variants.add(new ProductVariant("v4", "2", "Chico", "CAF-LAT-CH", 55.0, 20.0, 0.16, true, 100));
        variants.add(new ProductVariant("v5", "2", "Mediano", "CAF-LAT-MD", 65.0, 25.0, 0.16, true, 100));
        variants.add(new ProductVariant("v6", "2", "Grande", "CAF-LAT-GR", 75.0, 30.0, 0.16, true, 100));
        variants.add(new ProductVariant("v7", "3", "Chico", "CAF-CAP-CH", 50.0, 18.0, 0.16, true, 100));
        variants.add(new ProductVariant("v8", "3", "Mediano", "CAF-CAP-MD", 60.0, 23.0, 0.16, true, 100));
        variants.add(new ProductVariant("v9", "3", "Grande", "CAF-CAP-GR", 70.0, 28.0, 0.16, true, 100));
        variants.add(new ProductVariant("v19", "7", "Rebanada", "PAS-CHO-REB", 65.0, 25.0, 0.16, true, 24));
    }
}
```

**5. Archivo: `controller/ProductController.java`**
```java
package com.cafeteria.pos.controller;

import com.cafeteria.pos.model.Category;
import com.cafeteria.pos.model.Product;
import com.cafeteria.pos.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        List<Product> products = productService.getAllProducts();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable String id) {
        Product product = productService.getProductById(id);
        if (product == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(product);
    }

    @GetMapping("/categories")
    public ResponseEntity<List<Category>> getAllCategories() {
        List<Category> categories = productService.getAllCategories();
        return ResponseEntity.ok(categories);
    }

    @GetMapping("/categories/{id}")
    public ResponseEntity<Category> getCategoryById(@PathVariable String id) {
        Category category = productService.getCategoryById(id);
        if (category == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(category);
    }
}
```

### ✅ Verificación
Prueba con curl o Postman:
```bash
curl http://localhost:8080/api/products
curl http://localhost:8080/api/products/1
curl http://localhost:8080/api/products/categories
```

---

<a name="tarea-3"></a>
## 🎯 TAREA 3: ENDPOINTS DE INVENTARIO (GET)

### ✨ Objetivo
Implementar endpoints GET para obtener insumos/materias primas del inventario.

### 📝 Código Completo

**1. Archivo: `model/RawMaterial.java`**
```java
package com.cafeteria.pos.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RawMaterial {
    private String id;
    private String name;
    private String description;
    private String category;
    private String unit;
    private Double stock;
    private Double minStock;
    private Double cost;
}
```

**2. Archivo: `service/InventoryService.java`**
```java
package com.cafeteria.pos.service;

import com.cafeteria.pos.model.RawMaterial;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class InventoryService {
    private List<RawMaterial> rawMaterials;

    public InventoryService() {
        initializeFakeData();
    }

    public List<RawMaterial> getAllRawMaterials() {
        return new ArrayList<>(rawMaterials);
    }

    public RawMaterial getRawMaterialById(String id) {
        return rawMaterials.stream()
            .filter(rm -> rm.getId().equals(id))
            .findFirst()
            .orElse(null);
    }

    public List<RawMaterial> getLowStockMaterials() {
        return rawMaterials.stream()
            .filter(rm -> rm.getStock() <= rm.getMinStock())
            .collect(Collectors.toList());
    }

    public List<RawMaterial> getRawMaterialsByCategory(String category) {
        return rawMaterials.stream()
            .filter(rm -> rm.getCategory().equalsIgnoreCase(category))
            .collect(Collectors.toList());
    }

    private void initializeFakeData() {
        rawMaterials = new ArrayList<>();
        rawMaterials.add(new RawMaterial("rm1", "Café en Grano Arábica", 
            "Café premium de origen colombiano", "Café", "kg", 15.0, 5.0, 450.0));
        rawMaterials.add(new RawMaterial("rm2", "Café Molido", 
            "Café molido para espresso", "Café", "kg", 8.0, 3.0, 380.0));
        rawMaterials.add(new RawMaterial("rm3", "Leche Entera", 
            "Leche fresca pasteurizada", "Lácteos", "litros", 25.0, 10.0, 22.0));
        rawMaterials.add(new RawMaterial("rm4", "Leche Deslactosada", 
            "Leche sin lactosa", "Lácteos", "litros", 12.0, 5.0, 28.0));
        rawMaterials.add(new RawMaterial("rm5", "Crema para Batir", 
            "Crema para cappuccino", "Lácteos", "litros", 8.0, 3.0, 65.0));
        rawMaterials.add(new RawMaterial("rm6", "Azúcar Blanca", 
            "Azúcar refinada", "Endulzantes", "kg", 20.0, 5.0, 25.0));
        rawMaterials.add(new RawMaterial("rm7", "Splenda", 
            "Endulzante artificial", "Endulzantes", "cajas", 15.0, 5.0, 85.0));
        rawMaterials.add(new RawMaterial("rm9", "Jarabe de Vainilla", 
            "Saborizante para bebidas", "Saborizantes", "litros", 4.0, 2.0, 180.0));
        rawMaterials.add(new RawMaterial("rm12", "Té Verde en Hojas", 
            "Té verde premium", "Té", "kg", 3.0, 1.0, 350.0));
        rawMaterials.add(new RawMaterial("rm14", "Harina de Trigo", 
            "Harina para repostería", "Repostería", "kg", 30.0, 10.0, 18.0));
        rawMaterials.add(new RawMaterial("rm20", "Vasos 8oz", 
            "Vasos de papel chicos", "Desechables", "piezas", 500.0, 100.0, 0.8));
    }
}
```

**3. Archivo: `controller/InventoryController.java`**
```java
package com.cafeteria.pos.controller;

import com.cafeteria.pos.model.RawMaterial;
import com.cafeteria.pos.service.InventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {

    @Autowired
    private InventoryService inventoryService;

    @GetMapping("/raw-materials")
    public ResponseEntity<List<RawMaterial>> getAllRawMaterials() {
        List<RawMaterial> materials = inventoryService.getAllRawMaterials();
        return ResponseEntity.ok(materials);
    }

    @GetMapping("/raw-materials/{id}")
    public ResponseEntity<RawMaterial> getRawMaterialById(@PathVariable String id) {
        RawMaterial material = inventoryService.getRawMaterialById(id);
        if (material == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(material);
    }

    @GetMapping("/raw-materials/low-stock")
    public ResponseEntity<List<RawMaterial>> getLowStockMaterials() {
        List<RawMaterial> materials = inventoryService.getLowStockMaterials();
        return ResponseEntity.ok(materials);
    }

    @GetMapping("/raw-materials/category/{category}")
    public ResponseEntity<List<RawMaterial>> getRawMaterialsByCategory(@PathVariable String category) {
        List<RawMaterial> materials = inventoryService.getRawMaterialsByCategory(category);
        return ResponseEntity.ok(materials);
    }
}
```

### ✅ Verificación
```bash
curl http://localhost:8080/api/inventory/raw-materials
curl http://localhost:8080/api/inventory/raw-materials/rm1
curl http://localhost:8080/api/inventory/raw-materials/low-stock
curl http://localhost:8080/api/inventory/raw-materials/category/Café
```

---

## 📚 RESUMEN DE ENDPOINTS IMPLEMENTADOS

### Productos
- `GET /api/products` - Todos los productos con variantes
- `GET /api/products/{id}` - Un producto específico
- `GET /api/products/categories` - Todas las categorías
- `GET /api/products/categories/{id}` - Una categoría específica

### Inventario
- `GET /api/inventory/raw-materials` - Todos los insumos
- `GET /api/inventory/raw-materials/{id}` - Un insumo específico
- `GET /api/inventory/raw-materials/low-stock` - Insumos con stock bajo
- `GET /api/inventory/raw-materials/category/{category}` - Insumos por categoría

---

## 🎓 CONCEPTOS CLAVE

- **@RestController**: Controlador que devuelve JSON
- **@Service**: Clase con lógica de negocio
- **@GetMapping**: Define endpoint GET
- **@PathVariable**: Captura variables de URL
- **ResponseEntity**: Control de respuestas HTTP
- **Lombok**: Reduce código con @Data, @AllArgsConstructor, etc.

---

## 🚀 PRÓXIMOS PASOS

Una vez completadas estas 3 tareas, estarás listo para:
1. Implementar POST, PUT, DELETE
2. Conectar a base de datos (JPA + MySQL/PostgreSQL)
3. Agregar validaciones
4. Implementar Spring Security
