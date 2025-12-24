package com.demo.elasticsearch;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ElasticsearchDemoApplication {

    public static void main(String[] args) {
        SpringApplication.run(ElasticsearchDemoApplication.class, args);
        System.out.println("\n" + "=".repeat(80));
        System.out.println("🚀 APPLICATION DÉMARRÉE AVEC SUCCÈS");
        System.out.println("=".repeat(80));
        System.out.println("📊 Dashboard: http://localhost:8080");
        System.out.println("🔍 API REST: http://localhost:8080/api/products");
        System.out.println("📈 Kibana: http://localhost:5601");
        System.out.println("⚡ Elasticsearch: http://localhost:9200");
        System.out.println("=".repeat(80) + "\n");
    }
}
