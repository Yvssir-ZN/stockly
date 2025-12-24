package com.demo.elasticsearch.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SearchRequest {
    private String query;
    private String category;
    private String brand;
    private Double minPrice;
    private Double maxPrice;
    private Boolean available;

    @Builder.Default
    private Integer from = 0;

    @Builder.Default
    private Integer size = 20;
}
