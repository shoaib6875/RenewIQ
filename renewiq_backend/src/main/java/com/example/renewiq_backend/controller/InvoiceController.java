package com.example.renewiq_backend.controller;

import com.example.renewiq_backend.dto.ApiDtos.InvoiceDto;
import com.example.renewiq_backend.entity.Invoice;
import com.example.renewiq_backend.entity.InvoiceItem;
import com.example.renewiq_backend.entity.Tenant;
import com.example.renewiq_backend.repository.TenantRepository;
import com.example.renewiq_backend.service.BillingService;
import com.example.renewiq_backend.service.ApiMapper;
import com.example.renewiq_backend.service.InvoicePdfService;
import com.example.renewiq_backend.service.ResourceNotFoundException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {
    private final BillingService billing;
    private final InvoicePdfService pdf;
    private final TenantRepository tenants;

    public InvoiceController(BillingService billing, InvoicePdfService pdf, TenantRepository tenants) {
        this.billing = billing;
        this.pdf = pdf;
        this.tenants = tenants;
    }

    @GetMapping
    public List<InvoiceDto> list() {
        return billing.invoices();
    }

    @PatchMapping("/{id}/mark-paid")
    public InvoiceDto markPaid(@PathVariable Long id) {
        return ApiMapper.invoice(billing.markPaid(id));
    }

    @GetMapping(value = "/{id}/pdf", produces = "application/pdf")
    public ResponseEntity<byte[]> download(@PathVariable Long id) {
        Invoice invoice = billing.invoiceForPdf(id);
        Tenant tenant = tenants.findById(invoice.getTenantId())
                .orElseThrow(() -> new ResourceNotFoundException("Invoice business not found"));
        List<InvoiceItem> items = billing.itemsForInvoice(id);
        byte[] bytes = pdf.generate(invoice, tenant, billing.customerName(invoice.getCustomerId()),
                billing.customerEmail(invoice.getCustomerId()), items);
        pdf.store(invoice, bytes);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + invoice.getInvoiceNumber() + ".pdf\"")
                .body(bytes);
    }
}
