package com.example.renewiq_backend.entity;
import jakarta.persistence.*;import org.hibernate.annotations.JdbcTypeCode;import org.hibernate.type.SqlTypes;import java.math.BigDecimal;import java.time.OffsetDateTime;import java.util.*;
@Entity @Table(name="plans") public class Plan {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @Column(name="tenant_id",nullable=false) private Long tenantId;
 @Column(nullable=false) private String name; @Column(nullable=false,precision=12,scale=2) private BigDecimal price;
 @Column(name="\"interval\"",nullable=false) private String interval; private String description;
 @JdbcTypeCode(SqlTypes.JSON) @Column(columnDefinition="jsonb",nullable=false) private List<String> features=new ArrayList<>();
 @Column(nullable=false) private boolean active=true; @Column(name="created_at",nullable=false) private OffsetDateTime createdAt; @Column(name="updated_at",nullable=false) private OffsetDateTime updatedAt;
 protected Plan(){} public Plan(Long t,String n,BigDecimal p,String i,String d,List<String> f,boolean a){tenantId=t;update(n,p,i,d,f,a);createdAt=OffsetDateTime.now();}
 @PreUpdate void touch(){updatedAt=OffsetDateTime.now();} public void update(String n,BigDecimal p,String i,String d,List<String> f,boolean a){name=n;price=p;interval=i;description=d;features=f==null?new ArrayList<>():new ArrayList<>(f);active=a;updatedAt=OffsetDateTime.now();}
 public Long getId(){return id;}public Long getTenantId(){return tenantId;}public String getName(){return name;}public BigDecimal getPrice(){return price;}public String getInterval(){return interval;}public String getDescription(){return description;}public List<String> getFeatures(){return features;}public boolean isActive(){return active;}
}
