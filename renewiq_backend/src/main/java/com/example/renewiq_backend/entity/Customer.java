package com.example.renewiq_backend.entity;
import jakarta.persistence.*;import java.time.*;
@Entity @Table(name="customers") public class Customer {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @Column(name="tenant_id",nullable=false) private Long tenantId;
 @Column(nullable=false) private String name; private String email; private String phone; @Column(nullable=false) private String status="active";
 @Column(name="join_date",nullable=false) private LocalDate joinDate; private String notes;
 @Column(name="created_at",nullable=false) private OffsetDateTime createdAt; @Column(name="updated_at",nullable=false) private OffsetDateTime updatedAt;
 protected Customer(){} public Customer(Long t,String n,String e,String p,String s,LocalDate j,String notes){tenantId=t;name=n;email=e;phone=p;status=s==null?"active":s;joinDate=j==null?LocalDate.now():j;this.notes=notes;createdAt=updatedAt=OffsetDateTime.now();}
 @PreUpdate void update(){updatedAt=OffsetDateTime.now();} public Long getId(){return id;} public Long getTenantId(){return tenantId;} public String getName(){return name;} public String getEmail(){return email;} public String getPhone(){return phone;} public String getStatus(){return status;} public LocalDate getJoinDate(){return joinDate;} public String getNotes(){return notes;}
 public void update(String n,String e,String p,String s,String notes){name=n;email=e;phone=p;status=s;this.notes=notes;}
}
