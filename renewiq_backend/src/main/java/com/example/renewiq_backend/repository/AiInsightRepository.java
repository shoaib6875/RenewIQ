package com.example.renewiq_backend.repository;
import com.example.renewiq_backend.entity.AiInsight;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface AiInsightRepository extends JpaRepository<AiInsight,Long>{List<AiInsight> findAllByTenantIdOrderByGeneratedAtDesc(Long tenantId);Optional<AiInsight> findByIdAndTenantId(Long id,Long tenantId);}
