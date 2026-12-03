package com.example.renewiq_backend.repository;
import com.example.renewiq_backend.entity.InvoiceItem;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface InvoiceItemRepository extends JpaRepository<InvoiceItem,Long>{List<InvoiceItem> findAllByTenantId(Long tenantId);List<InvoiceItem> findAllByInvoiceIdAndTenantId(Long invoiceId,Long tenantId);}
