package com.example.renewiq_backend.repository;
import com.example.renewiq_backend.entity.Tenant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface TenantRepository extends JpaRepository<Tenant,Long> { Optional<Tenant> findByEmailIgnoreCase(String email); }
