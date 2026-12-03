package com.example.renewiq_backend.repository;
import com.example.renewiq_backend.entity.Plan;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface PlanRepository extends JpaRepository<Plan,Long>{List<Plan> findAllByTenantId(Long tenantId);Optional<Plan> findByIdAndTenantId(Long id,Long tenantId);}
