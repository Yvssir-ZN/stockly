package com.demo.elasticsearch.controller;

import com.demo.elasticsearch.dto.SearchRequest;
import com.demo.elasticsearch.dto.SearchResponse;
import com.demo.elasticsearch.dto.StatsResponse;
import com.demo.elasticsearch.model.Product;
import com.demo.elasticsearch.service.ProductService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        log.info("GET /api/products");
        return ResponseEntity.ok(productService.getAllProducts());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable String id) {
        log.info("GET /api/products/{}", id);
        return productService.getProductById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Product> createProduct(@RequestBody Product product) {
        log.info("POST /api/products - Création: {}", product.getName());
        Product created = productService.createProduct(product);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable String id, @RequestBody Product product) {
        log.info("PUT /api/products/{}", id);
        Product updated = productService.updateProduct(id, product);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable String id) {
        log.info("DELETE /api/products/{}", id);
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/search")
    public ResponseEntity<SearchResponse> search(@RequestBody SearchRequest request) {
        log.info("POST /api/products/search");
        SearchResponse response = productService.search(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/stats")
    public ResponseEntity<StatsResponse> getStatistics() {
        log.info("GET /api/products/stats");
        StatsResponse stats = productService.getStatistics();
        return ResponseEntity.ok(stats);
    }

    @PostMapping("/load")
    public ResponseEntity<Map<String, Object>> loadData(@RequestParam String filePath) {
        log.info("POST /api/products/load - file: {}", filePath);
        long count = productService.loadDataFromJson(filePath);
        return ResponseEntity.ok(Map.of(
            "success", true,
            "message", "Données chargées avec succès",
            "count", count
        ));
    }

    @DeleteMapping
    public ResponseEntity<Map<String, String>> deleteAllProducts() {
        log.info("DELETE /api/products (tous)");
        productService.deleteAllProducts();
        return ResponseEntity.ok(Map.of("message", "Tous les produits ont été supprimés"));
    }
}
