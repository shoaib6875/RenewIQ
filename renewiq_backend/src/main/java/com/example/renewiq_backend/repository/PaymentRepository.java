package com.example.renewiq_backend.repository;
import com.example.renewiq_backend.entity.Payment;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface PaymentRepository extends JpaRepository<Payment,Long>{List<Payment> findAllByTenantId(Long tenantId);Optional<Payment> findByTransactionId(String transactionId);boolean existsByTransactionId(String transactionId);}
