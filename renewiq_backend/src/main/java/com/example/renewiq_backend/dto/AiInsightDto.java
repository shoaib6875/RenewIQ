package com.example.renewiq_backend.dto;
import com.example.renewiq_backend.entity.AiInsight;import java.time.OffsetDateTime;import java.util.Map;
public record AiInsightDto(Long id,String type,String category,String icon,String title,String text,String description,String severity,Map<String,Object> data,OffsetDateTime generatedAt){
 public static AiInsightDto from(AiInsight i){String category=i.getType();String style=category.equals("upsell")?"success":"warning";String icon=category.equals("upsell")?"💎":"⚠️";return new AiInsightDto(i.getId(),style,category,icon,i.getTitle(),i.getDescription(),i.getDescription(),i.getSeverity(),i.getData(),i.getGeneratedAt());}
}
