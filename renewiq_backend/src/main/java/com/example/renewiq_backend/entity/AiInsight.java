package com.example.renewiq_backend.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import java.time.*;
import java.util.*;

@Entity
@Table(name="ai_insights")
public class AiInsight {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(name="tenant_id",nullable=false) private Long tenantId;
    @Column(nullable=false) private String type;
    @Column(nullable=false) private String title;
    @Column(nullable=false) private String description;
    @Column(nullable=false) private String severity;
    @JdbcTypeCode(SqlTypes.JSON) @Column(columnDefinition="jsonb",nullable=false) private Map<String,Object> data=new LinkedHashMap<>();
    @Column(name="generated_at",nullable=false) private OffsetDateTime generatedAt;
    @Column(name="created_at",nullable=false) private OffsetDateTime createdAt;
    @Column(name="updated_at",nullable=false) private OffsetDateTime updatedAt;
    protected AiInsight() {}
    public AiInsight(Long tenantId,String type,String title,String description,String severity,Map<String,Object> data){this.tenantId=tenantId;this.type=type;this.title=title;this.description=description;this.severity=severity;this.data=data==null?new LinkedHashMap<>():new LinkedHashMap<>(data);this.generatedAt=this.createdAt=this.updatedAt=OffsetDateTime.now();}
    public Long getId(){return id;} public Long getTenantId(){return tenantId;} public String getType(){return type;} public String getTitle(){return title;}
    public String getDescription(){return description;} public String getSeverity(){return severity;} public Map<String,Object> getData(){return data;}
    public OffsetDateTime getGeneratedAt(){return generatedAt;} public OffsetDateTime getCreatedAt(){return createdAt;} public OffsetDateTime getUpdatedAt(){return updatedAt;}
}
