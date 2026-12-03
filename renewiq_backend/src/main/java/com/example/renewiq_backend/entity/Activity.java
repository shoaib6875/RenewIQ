package com.example.renewiq_backend.entity;
import jakarta.persistence.*;import org.hibernate.annotations.JdbcTypeCode;import org.hibernate.type.SqlTypes;import java.time.OffsetDateTime;import java.util.*;
@Entity @Table(name="activities") public class Activity {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY)private Long id;@Column(name="tenant_id",nullable=false)private Long tenantId;@Column(name="user_id")private Long userId;@Column(nullable=false)private String action;@Column(name="entity_type",nullable=false)private String entityType;@Column(name="entity_id")private Long entityId;@JdbcTypeCode(SqlTypes.JSON) @Column(columnDefinition="jsonb",nullable=false)private Map<String,Object> details=new LinkedHashMap<>();@Column(name="created_at",nullable=false)private OffsetDateTime createdAt;protected Activity(){}
}
