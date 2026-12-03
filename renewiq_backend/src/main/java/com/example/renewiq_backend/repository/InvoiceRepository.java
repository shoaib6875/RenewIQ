package com.example.renewiq_backend.repository;
import com.example.renewiq_backend.entity.Invoice;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface InvoiceRepository extends JpaRepository<Invoice,Long>{List<Invoice> findAllByTenantId(Long tenantId);Optional<Invoice> findByIdAndTenantId(Long id,Long tenantId);long countByTenantId(Long tenantId);}
