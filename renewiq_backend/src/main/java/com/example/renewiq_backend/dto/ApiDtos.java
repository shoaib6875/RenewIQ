package com.example.renewiq_backend.dto;
import jakarta.validation.constraints.*;import java.math.BigDecimal;import java.time.LocalDate;import java.util.*;
public final class ApiDtos {
 private ApiDtos(){}
 public record CustomerRequest(@NotBlank @Size(max=160) String name,@NotBlank @Email String email,@Size(max=40) String phone,String status,String notes){}
 public record CustomerDto(Long id,String name,String email,String phone,String status,LocalDate joinDate,String notes){}
 public record PlanRequest(@NotBlank @Size(max=120) String name,@NotNull @DecimalMin("0.00") BigDecimal price,@NotBlank String interval,String description,List<String> features,Boolean active){}
 public record PlanDto(Long id,String name,BigDecimal price,String interval,String description,List<String> features,boolean active){}
 public record SubscriptionRequest(@NotNull Long customerId,@NotNull Long planId,LocalDate startDate,@DecimalMin("0.00") BigDecimal amount,Boolean autoRenew){}
 public record SubscriptionDto(Long id,Long customerId,Long planId,String status,LocalDate startDate,LocalDate endDate,LocalDate nextRenewal,BigDecimal amount,boolean autoRenew){}
 public record InvoiceDto(Long id,Long customerId,Long subscriptionId,String invoiceNumber,BigDecimal amount,String status,LocalDate dueDate,LocalDate paidDate){}
 public record PaymentDto(Long id,Long invoiceId,BigDecimal amount,String status,String paymentMethod,String transactionId,java.time.OffsetDateTime paidAt){}
 public record WebhookRequest(@NotBlank String transactionId,Long tenantId,Long invoiceId,@NotNull @DecimalMin("0.00") BigDecimal amount,String paymentMethod,String status,java.time.OffsetDateTime paidAt){}
}
