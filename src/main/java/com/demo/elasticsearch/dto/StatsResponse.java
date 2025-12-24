package com.demo.elasticsearch.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StatsResponse {
    private Long totalProducts;
    private Map<String, Long> categoryDistribution;
    private Map<String, Long> brandDistribution;
    private Double averagePrice;
    private Double maxPrice;
    private Double minPrice;
    private Map<String, Long> priceRanges;
}
