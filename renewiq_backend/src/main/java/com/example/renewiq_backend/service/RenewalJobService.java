package com.example.renewiq_backend.service;

import com.example.renewiq_backend.security.TenantContext;
import net.javacrumbs.shedlock.spring.annotation.SchedulerLock;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@Service
public class RenewalJobService {
    private final JdbcTemplate jdbc;
    public RenewalJobService(JdbcTemplate jdbc){this.jdbc=jdbc;}

    @Scheduled(cron="${renewiq.jobs.renewal-cron:0 0 8 * * *}")
    @SchedulerLock(name="renewiqRenewalAndReminderCycle",lockAtMostFor="PT15M",lockAtLeastFor="PT1S")
    @Transactional
    public void scheduledCycle(){
        List<Long> tenants=jdbc.query("select id from tenants",(rs,n)->rs.getLong(1));
        for(Long tenantId:tenants){TenantContext.setTenantId(tenantId);try{processTenant(tenantId);}finally{TenantContext.clear();}}
    }

    @SchedulerLock(name="renewiqRenewalAndReminderCycle",lockAtMostFor="PT15M",lockAtLeastFor="PT1S")
    @Transactional
    public Map<String,Object> runForCurrentTenant(){
        Long tenantId=TenantService.requireTenantId();
        try{return processTenant(tenantId);}finally{TenantContext.clear();}
    }

    private Map<String,Object> processTenant(Long tenantId){
        LocalDate today=LocalDate.now();
        List<Map<String,Object>> dueReminders=jdbc.queryForList("""
            select s.id as subscription_id,s.customer_id,s.next_renewal_date
            from subscriptions s where s.tenant_id=? and s.status='active'
              and s.next_renewal_date between current_date and current_date + 3
            """,tenantId);
        int reminders=0;
        for(Map<String,Object> row:dueReminders){
            Long subscriptionId=((Number)row.get("subscription_id")).longValue();
            Long customerId=((Number)row.get("customer_id")).longValue();
            LocalDate cycle=((java.sql.Date)row.get("next_renewal_date")).toLocalDate();
            String message="Your subscription renews on "+cycle+". Please contact us if you need help with your membership.";
            reminders+=jdbc.update("""
                insert into reminders(tenant_id,customer_id,subscription_id,channel,message,scheduled_at,status,renewal_cycle_date)
                values (?,?,?,'email',?,now(),'pending',?) on conflict do nothing
                """,tenantId,customerId,subscriptionId,message,cycle);
        }

        int overdue=jdbc.update("update invoices set status='overdue',updated_at=now() where tenant_id=? and status='pending' and due_date<current_date",tenantId);
        jdbc.update("update subscriptions set status='expired',next_renewal_date=null,updated_at=now() where tenant_id=? and status='active' and auto_renew=false and next_renewal_date<=current_date",tenantId);
        List<Map<String,Object>> dueSubscriptions=jdbc.queryForList("""
            select s.id as subscription_id,s.customer_id,s.plan_id,s.next_renewal_date,s.amount,
                   p.name as plan_name,p."interval" as plan_interval
            from subscriptions s join plans p on p.id=s.plan_id and p.tenant_id=s.tenant_id
            where s.tenant_id=? and s.status='active' and s.auto_renew=true
              and s.next_renewal_date is not null and s.next_renewal_date<=current_date
            order by s.next_renewal_date,s.id
            """,tenantId);
        int renewed=0;
        for(Map<String,Object> row:dueSubscriptions){
            Long subscriptionId=((Number)row.get("subscription_id")).longValue();
            Long customerId=((Number)row.get("customer_id")).longValue();
            Long planId=((Number)row.get("plan_id")).longValue();
            LocalDate cycle=((java.sql.Date)row.get("next_renewal_date")).toLocalDate();
            BigDecimal amount=(BigDecimal)row.get("amount");
            String interval=(String)row.get("plan_interval");
            LocalDate next=switch(interval){case "monthly"->cycle.plusMonths(1);case "quarterly"->cycle.plusMonths(3);case "yearly"->cycle.plusYears(1);default->throw new IllegalStateException("Unsupported renewal interval: "+interval);};
            Long invoiceCount=jdbc.queryForObject("select count(*) from invoices where tenant_id=?",Long.class,tenantId);
            String number="INV-"+today.getYear()+"-"+String.format("%04d",invoiceCount+1);
            List<Long> inserted=jdbc.query("""
                insert into invoices(tenant_id,customer_id,subscription_id,invoice_number,amount,status,due_date,renewal_cycle_date)
                values (?,?,?,?,?,'pending',?,?) on conflict do nothing returning id
                """,(rs,n)->rs.getLong(1),tenantId,customerId,subscriptionId,number,amount,cycle,cycle);
            if(!inserted.isEmpty())jdbc.update("insert into invoice_items(tenant_id,invoice_id,description,quantity,unit_price,amount) values (?,?,?,?,?,?)",tenantId,inserted.get(0),row.get("plan_name"),1,amount,amount);
            jdbc.update("update subscriptions set start_date=?,end_date=?,next_renewal_date=?,updated_at=now() where tenant_id=? and id=?",cycle,next,next,tenantId,subscriptionId);
            jdbc.update("insert into activities(tenant_id,action,entity_type,entity_id) values (?,?,?,?)",tenantId,"RENEW","subscription",subscriptionId);
            renewed++;
        }
        return Map.of("tenantId",tenantId,"remindersQueued",reminders,"invoicesMarkedOverdue",overdue,"subscriptionsRenewed",renewed,"processedAt",java.time.OffsetDateTime.now());
    }
}
