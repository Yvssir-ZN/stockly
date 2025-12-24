package com.demo.elasticsearch.dto;

import com.demo.elasticsearch.model.Product;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SearchResponse {
    private List<ProductResult> results;
    private Long total;
    private Long took;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ProductResult {
        private Product product;
        private Double score;
    }
}
