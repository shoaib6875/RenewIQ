package com.example.renewiq_backend.service;
import com.example.renewiq_backend.dto.ApiDtos.*;import com.example.renewiq_backend.entity.*;
public final class ApiMapper {
 private ApiMapper(){}
 public static CustomerDto customer(Customer c){return new CustomerDto(c.getId(),c.getName(),c.getEmail(),c.getPhone(),c.getStatus(),c.getJoinDate(),c.getNotes());}
 public static PlanDto plan(Plan p){return new PlanDto(p.getId(),p.getName(),p.getPrice(),p.getInterval(),p.getDescription(),p.getFeatures(),p.isActive());}
 public static SubscriptionDto subscription(Subscription s){return new SubscriptionDto(s.getId(),s.getCustomerId(),s.getPlanId(),s.getStatus(),s.getStartDate(),s.getEndDate(),s.getNextRenewalDate(),s.getAmount(),s.isAutoRenew());}
 public static InvoiceDto invoice(Invoice i){return new InvoiceDto(i.getId(),i.getCustomerId(),i.getSubscriptionId(),i.getInvoiceNumber(),i.getAmount(),i.getStatus(),i.getDueDate(),i.getPaidDate());}
 public static PaymentDto payment(Payment p){return new PaymentDto(p.getId(),p.getInvoiceId(),p.getAmount(),p.getStatus(),p.getPaymentMethod(),p.getTransactionId(),p.getPaidAt());}
}
