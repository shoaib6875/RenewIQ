package com.example.renewiq_backend.repository;
import com.example.renewiq_backend.entity.Subscription;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface SubscriptionRepository extends JpaRepository<Subscription,Long>{List<Subscription> findAllByTenantId(Long tenantId);Optional<Subscription> findByIdAndTenantId(Long id,Long tenantId);}
