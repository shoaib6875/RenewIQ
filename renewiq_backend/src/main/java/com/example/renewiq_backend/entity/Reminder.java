package com.example.renewiq_backend.entity;

import jakarta.persistence.*;
import java.time.*;

@Entity
@Table(name="reminders")
public class Reminder {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(name="tenant_id",nullable=false) private Long tenantId;
    @Column(name="customer_id") private Long customerId;
    @Column(name="subscription_id") private Long subscriptionId;
    @Column(nullable=false) private String channel;
    @Column(nullable=false) private String message;
    @Column(name="scheduled_at",nullable=false) private OffsetDateTime scheduledAt;
    @Column(nullable=false) private String status;
    @Column(name="sent_at") private OffsetDateTime sentAt;
    @Column(name="renewal_cycle_date") private LocalDate renewalCycleDate;
    @Column(name="created_at",nullable=false) private OffsetDateTime createdAt;
    @Column(name="updated_at",nullable=false) private OffsetDateTime updatedAt;
    protected Reminder() {}
    public Long getId(){return id;} public Long getTenantId(){return tenantId;} public Long getCustomerId(){return customerId;}
    public Long getSubscriptionId(){return subscriptionId;} public String getChannel(){return channel;} public String getMessage(){return message;}
    public OffsetDateTime getScheduledAt(){return scheduledAt;} public String getStatus(){return status;} public OffsetDateTime getSentAt(){return sentAt;}
    public LocalDate getRenewalCycleDate(){return renewalCycleDate;} public OffsetDateTime getCreatedAt(){return createdAt;} public OffsetDateTime getUpdatedAt(){return updatedAt;}
}
