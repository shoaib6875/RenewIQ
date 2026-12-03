package com.example.renewiq_backend.repository;
import com.example.renewiq_backend.entity.Activity;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface ActivityRepository extends JpaRepository<Activity,Long>{List<Activity> findTop25ByTenantIdOrderByCreatedAtDesc(Long tenantId);}
