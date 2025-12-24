package com.demo.elasticsearch.exception;

public class ProductNotFoundException extends RuntimeException {
    public ProductNotFoundException(String id) {
        super("Produit non trouvé avec l'ID: " + id);
    }
}
