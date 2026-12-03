package com.example.renewiq_backend.entity;
import jakarta.persistence.*;import java.math.BigDecimal;import java.time.*;
@Entity @Table(name="subscriptions") public class Subscription {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;@Column(name="tenant_id",nullable=false)private Long tenantId;
 @Column(name="customer_id",nullable=false)private Long customerId;@Column(name="plan_id",nullable=false)private Long planId;@Column(nullable=false)private String status;
 @Column(name="start_date",nullable=false)private LocalDate startDate;@Column(name="end_date",nullable=false)private LocalDate endDate;@Column(name="next_renewal_date")private LocalDate nextRenewalDate;
 @Column(nullable=false,precision=12,scale=2)private BigDecimal amount;@Column(name="auto_renew",nullable=false)private boolean autoRenew;
 @Column(name="created_at",nullable=false)private OffsetDateTime createdAt;@Column(name="updated_at",nullable=false)private OffsetDateTime updatedAt;
 protected Subscription(){} public Subscription(Long t,Long c,Long p,LocalDate start,LocalDate end,BigDecimal a,boolean renew){tenantId=t;customerId=c;planId=p;startDate=start;endDate=end;nextRenewalDate=end;amount=a;autoRenew=renew;status="active";createdAt=updatedAt=OffsetDateTime.now();}
 public void cancel(){status="cancelled";autoRenew=false;nextRenewalDate=null;updatedAt=OffsetDateTime.now();}public Long getId(){return id;}public Long getTenantId(){return tenantId;}public Long getCustomerId(){return customerId;}public Long getPlanId(){return planId;}public String getStatus(){return status;}public LocalDate getStartDate(){return startDate;}public LocalDate getEndDate(){return endDate;}public LocalDate getNextRenewalDate(){return nextRenewalDate;}public BigDecimal getAmount(){return amount;}public boolean isAutoRenew(){return autoRenew;}
}
