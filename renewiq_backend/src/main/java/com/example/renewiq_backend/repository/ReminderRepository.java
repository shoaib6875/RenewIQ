package com.example.renewiq_backend.repository;
import com.example.renewiq_backend.entity.Reminder;import org.springframework.data.jpa.repository.JpaRepository;import java.time.LocalDate;import java.util.*;
public interface ReminderRepository extends JpaRepository<Reminder,Long>{List<Reminder> findAllByTenantIdOrderByScheduledAtDesc(Long tenantId);Optional<Reminder> findFirstByTenantIdAndSubscriptionIdAndRenewalCycleDate(Long tenantId,Long subscriptionId,LocalDate renewalCycleDate);}
