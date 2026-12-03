package com.example.renewiq_backend.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.math.BigDecimal;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {
 private final JdbcTemplate jdbc;private final PasswordEncoder encoder;
 public DataSeeder(JdbcTemplate jdbc,PasswordEncoder encoder){this.jdbc=jdbc;this.encoder=encoder;}
 @Override @Transactional public void run(String... args){if(jdbc.queryForObject("select count(*) from tenants",Long.class)>0)return;
  long tenant=jdbc.queryForObject("insert into tenants(name,email,owner_name) values (?,?,?) returning id",Long.class,"FitPro Gym","admin@fitpro.gym","Admin");
  jdbc.update("insert into users(tenant_id,full_name,email,password_hash,role) values (?,?,?,?,?)",tenant,"Admin","admin@fitpro.gym",encoder.encode("demo123"),"ADMIN");
  long[] plan=new long[4];String[][] plans={{"Monthly Basic","999","monthly","Access to gym floor and locker"},{"Monthly Premium","1999","monthly","Full access, classes and PT discount"},{"Yearly Gold","18999","yearly","Best value annual membership"},{"Quarterly Flex","5499","quarterly","Flexible three month plan"}};
  for(int i=0;i<plans.length;i++)plan[i]=jdbc.queryForObject("insert into plans(tenant_id,name,price,\"interval\",description,features) values (?,?,?,?,?,?::jsonb) returning id",Long.class,tenant,plans[i][0],new BigDecimal(plans[i][1]),plans[i][2],plans[i][3],"[\"Gym access\",\"Member support\"]");
  String[][] people={{"Vinit Kumar","vinitkumar@gmail.com","+91 98765 43210"},{"Shoaib Akhtar","shoaibakhtar14022002@gmail.com","+91 91234 56789"},{"Aqbal Ahmad","aqbalahmad09@email.com","+91 99887 76655"},{"Mahwish","mahwish@gmail.com","+91 95432 10987"},{"Piyush Raj","piyush@email.com","+91 96543 21098"}};
  long[] customer=new long[people.length];for(int i=0;i<people.length;i++)customer[i]=jdbc.queryForObject("insert into customers(tenant_id,name,email,phone,status,join_date) values (?,?,?,?,?,?) returning id",Long.class,tenant,people[i][0],people[i][1],people[i][2],"active",LocalDate.now().minusDays(90L+i*21));
  LocalDate today=LocalDate.now();LocalDate[] end={today.plusDays(40),today.plusDays(9),today.plusMonths(4),today.minusDays(20),today.plusDays(75)};int[] plansFor={1,0,2,3,1};long[] subs=new long[5];
  for(int i=0;i<people.length;i++){LocalDate start=end[i].minusMonths(plansFor[i]==2?12:plansFor[i]==3?3:1);String state=i==3?"expired":"active";subs[i]=jdbc.queryForObject("insert into subscriptions(tenant_id,customer_id,plan_id,status,start_date,end_date,next_renewal_date,amount,auto_renew) values (?,?,?,?,?,?,?,?,?) returning id",Long.class,tenant,customer[i],plan[plansFor[i]],state,start,end[i],state.equals("active")?end[i]:null,new BigDecimal(plans[plansFor[i]][1]),i!=3);}
  for(int i=0;i<people.length;i++){String inv="INV-"+today.getYear()+"-"+String.format("%03d",i+1);LocalDate due=today.minusDays(20L-i*3);String status=i==1?"pending":"paid";BigDecimal amount=new BigDecimal(plans[plansFor[i]][1]);Long id=jdbc.queryForObject("insert into invoices(tenant_id,customer_id,subscription_id,invoice_number,amount,status,due_date,paid_date) values (?,?,?,?,?,?,?,?) returning id",Long.class,tenant,customer[i],subs[i],inv,amount,status,due,status.equals("paid")?due:null);jdbc.update("insert into invoice_items(tenant_id,invoice_id,description,quantity,unit_price,amount) values (?,?,?,?,?,?)",tenant,id,plans[plansFor[i]][0],1,amount,amount);if(status.equals("paid"))jdbc.update("insert into payments(tenant_id,invoice_id,amount,status,payment_method,transaction_id,paid_at) values (?,?,?,?,?,?,?)",tenant,id,amount,"succeeded","demo","seed-payment-"+id,due);}
  jdbc.update("insert into ai_insights(tenant_id,type,title,description,severity) values (?,?,?,?,?)",tenant,"renewal","Several memberships renew soon","Three members have renewal dates in the next 45 days. Follow up with them to support retention.","warning");
 }
}
