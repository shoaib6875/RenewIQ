package com.example.renewiq_backend.repository;
import com.example.renewiq_backend.entity.Customer;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface CustomerRepository extends JpaRepository<Customer,Long>{List<Customer> findAllByTenantId(Long tenantId);Optional<Customer> findByIdAndTenantId(Long id,Long tenantId);}
