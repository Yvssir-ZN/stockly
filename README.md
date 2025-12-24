# 🔍 Elasticsearch Demo - Application E-Commerce

Application de démonstration complète avec Elasticsearch, Spring Boot et interface web interactive.

## 📋 Fonctionnalités

- **Recherche full-text** sur nom et description
- **Filtres multiples** (catégorie, marque, prix, disponibilité)
- **Statistiques et agrégations** en temps réel
- **CRUD complet** des produits
- **Dashboard interactif** avec graphiques Chart.js
- **API REST** documentée

## 🚀 Démarrage rapide

### 1. Démarrer Elasticsearch
```bash
docker-compose up -d
```

### 2. Compiler et démarrer l'application
```bash
mvn clean install
mvn spring-boot:run
```

### 3. Charger les données
```bash
curl -X POST "http://localhost:8080/api/products/load?filePath=data/products.json"
```

### 4. Ouvrir le dashboard
http://localhost:8080

## 📚 Documentation

- [Guide d'installation](docs/GUIDE_INSTALLATION.md)
- [Exemples de requêtes DSL](docs/REQUETES_DSL.md)

## 🛠️ Technologies

- Java 17
- Spring Boot 3.2.0
- Elasticsearch 8.11.0
- Thymeleaf
- Bootstrap 5
- Chart.js

## 📝 Licence

MIT License
