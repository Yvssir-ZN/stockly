package com.demo.elasticsearch.service;

import com.demo.elasticsearch.dto.SearchRequest;
import com.demo.elasticsearch.dto.SearchResponse;
import com.demo.elasticsearch.dto.StatsResponse;
import com.demo.elasticsearch.model.Product;
import com.demo.elasticsearch.repository.ProductRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Slf4j
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final ObjectMapper objectMapper;

    public Product createProduct(Product product) {
        log.info("Création du produit: {}", product.getName());
        return productRepository.save(product);
    }

    public Product updateProduct(String id, Product product) {
        log.info("Mise à jour du produit ID: {}", id);
        product.setId(id);
        return productRepository.save(product);
    }

    public void deleteProduct(String id) {
        log.info("Suppression du produit ID: {}", id);
        productRepository.deleteById(id);
    }

    public Optional<Product> getProductById(String id) {
        return productRepository.findById(id);
    }

    public List<Product> getAllProducts() {
        List<Product> products = new ArrayList<>();
        productRepository.findAll().forEach(products::add);
        return products;
    }

    public SearchResponse search(SearchRequest request) {
        try {
            log.info("Recherche: query='{}', category='{}', minPrice={}, maxPrice={}", 
                    request.getQuery(), request.getCategory(), request.getMinPrice(), request.getMaxPrice());

            List<Product> allProducts = getAllProducts();
            List<Product> filteredProducts = allProducts.stream()
                .filter(p -> matchesQuery(p, request))
                .collect(Collectors.toList());

            List<SearchResponse.ProductResult> results = filteredProducts.stream()
                .map(p -> SearchResponse.ProductResult.builder()
                    .product(p)
                    .score(calculateScore(p, request))
                    .build())
                .sorted((a, b) -> Double.compare(b.getScore(), a.getScore()))
                .limit(request.getSize())
                .collect(Collectors.toList());

            return SearchResponse.builder()
                .results(results)
                .total((long) filteredProducts.size())
                .took(10L)
                .build();

        } catch (Exception e) {
            log.error("Erreur lors de la recherche", e);
            throw new RuntimeException("Erreur lors de la recherche", e);
        }
    }

    private boolean matchesQuery(Product product, SearchRequest request) {
        if (request.getQuery() != null && !request.getQuery().isEmpty()) {
            String query = request.getQuery().toLowerCase();
            if (!product.getName().toLowerCase().contains(query) && 
                !product.getDescription().toLowerCase().contains(query)) {
                return false;
            }
        }
        if (request.getCategory() != null && !request.getCategory().isEmpty()) {
            if (!product.getCategory().equals(request.getCategory())) {
                return false;
            }
        }
        if (request.getBrand() != null && !request.getBrand().isEmpty()) {
            if (!product.getBrand().equals(request.getBrand())) {
                return false;
            }
        }
        if (request.getMinPrice() != null && product.getPrice() < request.getMinPrice()) {
            return false;
        }
        if (request.getMaxPrice() != null && product.getPrice() > request.getMaxPrice()) {
            return false;
        }
        if (request.getAvailable() != null && request.getAvailable() && !product.getIsAvailable()) {
            return false;
        }
        return true;
    }

    private double calculateScore(Product product, SearchRequest request) {
        double score = 1.0;
        if (request.getQuery() != null && !request.getQuery().isEmpty()) {
            String query = request.getQuery().toLowerCase();
            if (product.getName().toLowerCase().contains(query)) {
                score += 2.0;
            }
            if (product.getDescription().toLowerCase().contains(query)) {
                score += 1.0;
            }
        }
        score += (product.getRating() != null ? product.getRating() / 5.0 : 0);
        score += (product.getIsAvailable() ? 0.5 : 0);
        return score;
    }

    public StatsResponse getStatistics() {
        try {
            log.info("Calcul des statistiques");

            List<Product> allProducts = getAllProducts();

            Map<String, Long> categoryCount = allProducts.stream()
                .collect(Collectors.groupingBy(Product::getCategory, Collectors.counting()));

            Map<String, Long> brandCount = allProducts.stream()
                .collect(Collectors.groupingBy(Product::getBrand, Collectors.counting()));

            double avgPrice = allProducts.stream()
                .mapToDouble(Product::getPrice)
                .average()
                .orElse(0.0);

            double maxPrice = allProducts.stream()
                .mapToDouble(Product::getPrice)
                .max()
                .orElse(0.0);

            double minPrice = allProducts.stream()
                .mapToDouble(Product::getPrice)
                .min()
                .orElse(0.0);

            Map<String, Long> priceRanges = new LinkedHashMap<>();
            priceRanges.put("Moins de 50€", allProducts.stream().filter(p -> p.getPrice() < 50).count());
            priceRanges.put("50€ - 200€", allProducts.stream().filter(p -> p.getPrice() >= 50 && p.getPrice() < 200).count());
            priceRanges.put("200€ - 500€", allProducts.stream().filter(p -> p.getPrice() >= 200 && p.getPrice() < 500).count());
            priceRanges.put("Plus de 500€", allProducts.stream().filter(p -> p.getPrice() >= 500).count());

            return StatsResponse.builder()
                .totalProducts((long) allProducts.size())
                .categoryDistribution(categoryCount)
                .brandDistribution(brandCount)
                .averagePrice(avgPrice)
                .maxPrice(maxPrice)
                .minPrice(minPrice)
                .priceRanges(priceRanges)
                .build();

        } catch (Exception e) {
            log.error("Erreur lors du calcul des statistiques", e);
            throw new RuntimeException("Erreur lors du calcul des statistiques", e);
        }
    }

    public long loadDataFromJson(String filePath) {
        try {
            log.info("Chargement des données depuis: {}", filePath);

            String content = new String(Files.readAllBytes(Paths.get(filePath)));
            Product[] products = objectMapper.readValue(content, Product[].class);

            productRepository.saveAll(Arrays.asList(products));

            log.info("{} produits indexés avec succès", products.length);
            return products.length;

        } catch (IOException e) {
            log.error("Erreur lors du chargement des données", e);
            throw new RuntimeException("Erreur lors du chargement des données", e);
        }
    }

    public void deleteAllProducts() {
        log.info("Suppression de tous les produits");
        productRepository.deleteAll();
    }
}
