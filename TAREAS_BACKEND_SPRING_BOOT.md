# 📋 TAREAS BACKEND - SISTEMA POS RESTAURANTE
## Spring Boot - Módulos de Productos e Inventario

Este documento contiene las tareas detalladas para desarrollar el backend del sistema POS usando Spring Boot. Cada tarea incluye descripción, código de ejemplo y criterios de aceptación.

---

## 🎯 TAREA 1: CONFIGURACIÓN INICIAL DEL PROYECTO
**Prioridad:** ALTA | **Tiempo estimado:** 30-45 minutos

### Descripción
Crear un nuevo proyecto Spring Boot con todas las dependencias necesarias para desarrollar una API REST que maneje productos e inventario.

### Pasos a seguir

#### 1.1 Crear el proyecto en Spring Initializr
Visita https://start.spring.io/ y configura:
- **Project:** Maven
- **Language:** Java  
- **Spring Boot:** 3.2.x
- **Group:** com.cafeteria
- **Artifact:** pos-backend
- **Java:** 17 o 21

#### 1.2 Dependencias requeridas
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-devtools</artifactId>
</dependency>
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
</dependency>
```

#### 1.3 Configurar CORS
Crea: `src/main/java/com/cafeteria/pos/config/CorsConfig.java`
