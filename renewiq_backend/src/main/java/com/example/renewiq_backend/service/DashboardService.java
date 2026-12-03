package com.example.renewiq_backend.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import java.math.*;import java.sql.*;import java.time.*;import java.time.format.DateTimeFormatter;import java.util.*;

@Service public class DashboardService {
 private final JdbcTemplate jdbc;private final ObjectMapper mapper;
 public DashboardService(JdbcTemplate jdbc,ObjectMapper mapper){this.jdbc=jdbc;this.mapper=mapper;}
 public Map<String,Object> dashboard(){Long tenant=TenantService.requireTenantId();Map<String,Object> out=new LinkedHashMap<>();
  out.put("totalRevenue",sum("select coalesce(sum(amount),0) from invoices where tenant_id=? and status='paid'",tenant));
  out.put("mrr",jdbc.queryForObject("""
   select coalesce(sum(case p."interval" when 'monthly' then s.amount when 'quarterly' then round(s.amount/3) when 'yearly' then round(s.amount/12) else 0 end),0) from subscriptions s join plans p on p.id=s.plan_id and p.tenant_id=s.tenant_id where s.tenant_id=? and s.status='active'
   """,BigDecimal.class,tenant));
  out.put("activeSubscriptionCount",count("select count(*) from subscriptions where tenant_id=? and status='active'",tenant));out.put("cancelledSubscriptionCount",count("select count(*) from subscriptions where tenant_id=? and status='cancelled'",tenant));out.put("expiredSubscriptionCount",count("select count(*) from subscriptions where tenant_id=? and status='expired'",tenant));
  out.put("pendingInvoiceTotal",sum("select coalesce(sum(amount),0) from invoices where tenant_id=? and status='pending'",tenant));out.put("overdueInvoiceTotal",sum("select coalesce(sum(amount),0) from invoices where tenant_id=? and status='overdue'",tenant));
  out.put("upcomingRenewals",renewalRows(tenant,-30,30,5));out.put("recentActivities",activities(tenant,10));return out;
 }
 public Map<String,Object> analytics(){Long tenant=TenantService.requireTenantId();Map<String,Object> out=new LinkedHashMap<>();
  BigDecimal revenue=sum("select coalesce(sum(amount),0) from invoices where tenant_id=? and status='paid'",tenant);long active=count("select count(*) from subscriptions where tenant_id=? and status='active'",tenant);
  long totalCustomers=count("select count(*) from customers where tenant_id=?",tenant);long churned=count("select count(*) from customers where tenant_id=? and status in ('inactive','churned')",tenant);
  BigDecimal pending=sum("select coalesce(sum(amount),0) from invoices where tenant_id=? and status in ('pending','overdue')",tenant);BigDecimal billed=sum("select coalesce(sum(amount),0) from invoices where tenant_id=?",tenant);BigDecimal collected=sum("select coalesce(sum(amount),0) from invoices where tenant_id=? and status='paid'",tenant);
  out.put("totalRevenue",revenue);out.put("activeSubscriptions",active);out.put("avgRevenuePerSubscription",active==0?BigDecimal.ZERO:revenue.divide(BigDecimal.valueOf(active),0,RoundingMode.HALF_UP));out.put("pendingCollection",pending);
  out.put("churnRate",totalCustomers==0?BigDecimal.ZERO:BigDecimal.valueOf(churned*100.0/totalCustomers).setScale(1,RoundingMode.HALF_UP));out.put("monthlyRevenueTrend",monthlyTrend(tenant));out.put("planDistribution",planDistribution(tenant));out.put("customerStatusBreakdown",customerStatuses(tenant));out.put("revenueByPlan",revenueByPlan(tenant));
  Map<String,Object> collections=new LinkedHashMap<>();collections.put("totalInvoiced",billed);collections.put("collected",collected);collections.put("pending",sum("select coalesce(sum(amount),0) from invoices where tenant_id=? and status='pending'",tenant));collections.put("overdue",sum("select coalesce(sum(amount),0) from invoices where tenant_id=? and status='overdue'",tenant));collections.put("collectionRate",billed.signum()==0?BigDecimal.ZERO:collected.multiply(BigDecimal.valueOf(100)).divide(billed,1,RoundingMode.HALF_UP));collections.put("successfulPayments",count("select count(*) from payments where tenant_id=? and status in ('succeeded','paid')",tenant));out.put("paymentCollection",collections);return out;
 }
 public List<Map<String,Object>> renewals(){return renewalRows(TenantService.requireTenantId(),7,30,1000);}
 public List<Map<String,Object>> recentActivities(){return activities(TenantService.requireTenantId(),100);}
 private List<Map<String,Object>> renewalRows(Long t,int from,int through,int limit){return jdbc.query("""
  select s.id,s.customer_id,c.name customer_name,s.plan_id,p.name plan_name,s.status,s.start_date,s.end_date,s.next_renewal_date,s.amount,s.auto_renew,
   (s.next_renewal_date-current_date) days_until,coalesce((select r.status from reminders r where r.tenant_id=s.tenant_id and r.subscription_id=s.id and r.renewal_cycle_date=s.next_renewal_date order by r.created_at desc limit 1),'not_scheduled') reminder_status
  from subscriptions s join customers c on c.id=s.customer_id and c.tenant_id=s.tenant_id join plans p on p.id=s.plan_id and p.tenant_id=s.tenant_id
  where s.tenant_id=? and s.status='active' and s.next_renewal_date between current_date + ? and current_date + ?
  order by s.next_renewal_date limit ?
  """,(rs,n)->{Map<String,Object> m=new LinkedHashMap<>();m.put("id",rs.getLong("id"));m.put("customerId",rs.getLong("customer_id"));m.put("customerName",rs.getString("customer_name"));m.put("planId",rs.getLong("plan_id"));m.put("planName",rs.getString("plan_name"));m.put("status",rs.getString("status"));m.put("startDate",rs.getDate("start_date").toLocalDate());m.put("endDate",rs.getDate("end_date").toLocalDate());m.put("nextRenewal",rs.getDate("next_renewal_date").toLocalDate());m.put("amount",rs.getBigDecimal("amount"));m.put("autoRenew",rs.getBoolean("auto_renew"));m.put("daysUntil",rs.getInt("days_until"));m.put("reminderStatus",rs.getString("reminder_status"));return m;},t,from,through,limit);}
 private List<Map<String,Object>> activities(Long t,int limit){return jdbc.query("select id,user_id,action,entity_type,entity_id,created_at,details::text details from activities where tenant_id=? order by created_at desc limit ?",(rs,n)->{Map<String,Object> m=new LinkedHashMap<>();m.put("id",rs.getLong("id"));long user=rs.getLong("user_id");m.put("userId",rs.wasNull()?null:user);m.put("action",rs.getString("action"));m.put("entityType",rs.getString("entity_type"));long eid=rs.getLong("entity_id");m.put("entityId",rs.wasNull()?null:eid);m.put("createdAt",rs.getObject("created_at",OffsetDateTime.class));try{m.put("details",mapper.readValue(rs.getString("details"),new TypeReference<Map<String,Object>>(){}));}catch(Exception e){m.put("details",Map.of());}return m;},t,limit);}
 private List<Map<String,Object>> monthlyTrend(Long t){Map<String,BigDecimal> amounts=new HashMap<>();jdbc.query("""
  select to_char(date_trunc('month', paid_date), 'YYYY-MM') as month_key, sum(amount) as revenue
  from invoices
  where tenant_id = ? and status = 'paid' and paid_date is not null
    and paid_date >= date_trunc('month', current_date) - interval '5 months'
  group by date_trunc('month', paid_date)
  """,rs->{amounts.put(rs.getString("month_key"),rs.getBigDecimal("revenue"));},t);List<Map<String,Object>> result=new ArrayList<>();YearMonth current=YearMonth.now();for(int n=5;n>=0;n--){YearMonth month=current.minusMonths(n);Map<String,Object> row=new LinkedHashMap<>();row.put("month",month.format(DateTimeFormatter.ofPattern("MMM")));row.put("year",month.getYear());row.put("revenue",amounts.getOrDefault(month.toString(),BigDecimal.ZERO));result.add(row);}return result;}
 private Map<String,Long> planDistribution(Long t){Map<String,Long> out=new LinkedHashMap<>();jdbc.query("select p.name,count(*) subscriptions from subscriptions s join plans p on p.id=s.plan_id and p.tenant_id=s.tenant_id where s.tenant_id=? and s.status='active' group by p.id,p.name order by subscriptions desc",rs->{out.put(rs.getString("name"),rs.getLong("subscriptions"));},t);return out;}
 private Map<String,Long> customerStatuses(Long t){Map<String,Long> out=new LinkedHashMap<>();jdbc.query("select status,count(*) count from customers where tenant_id=? group by status",rs->{out.put(rs.getString("status"),rs.getLong("count"));},t);return out;}
 private List<Map<String,Object>> revenueByPlan(Long t){return jdbc.query("""
  select p.id plan_id,p.name,count(distinct s.id) subscriptions,coalesce(sum(case when i.status='paid' then i.amount else 0 end),0) total_billed from plans p left join subscriptions s on s.plan_id=p.id and s.tenant_id=p.tenant_id left join invoices i on i.subscription_id=s.id and i.tenant_id=s.tenant_id where p.tenant_id=? group by p.id,p.name order by p.name
  """,(rs,n)->Map.of("id",rs.getLong("plan_id"),"planId",rs.getLong("plan_id"),"name",rs.getString("name"),"subscriptions",rs.getLong("subscriptions"),"totalBilled",rs.getBigDecimal("total_billed")),t);}
 private BigDecimal sum(String sql,Long t){return jdbc.queryForObject(sql,BigDecimal.class,t);}private long count(String sql,Long t){Long v=jdbc.queryForObject(sql,Long.class,t);return v==null?0:v;}
}
