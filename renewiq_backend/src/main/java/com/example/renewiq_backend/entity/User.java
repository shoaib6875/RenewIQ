package com.example.renewiq_backend.entity;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity @Table(name="users")
public class User {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(fetch=FetchType.EAGER,optional=false) @JoinColumn(name="tenant_id",nullable=false) private Tenant tenant;
 @Column(name="full_name",nullable=false) private String fullName;
 @Column(nullable=false,unique=true) private String email;
 @Column(name="password_hash",nullable=false) private String passwordHash;
 @Column(nullable=false) private String role;
 @Column(name="is_active",nullable=false) private boolean active=true;
 @Column(name="created_at",nullable=false) private OffsetDateTime createdAt;
 protected User() {}
 public User(Tenant tenant,String fullName,String email,String passwordHash,String role){this.tenant=tenant;this.fullName=fullName;this.email=email.toLowerCase();this.passwordHash=passwordHash;this.role=role;this.createdAt=OffsetDateTime.now();}
 public Long getId(){return id;} public Tenant getTenant(){return tenant;} public String getFullName(){return fullName;} public String getEmail(){return email;} public String getPasswordHash(){return passwordHash;} public String getRole(){return role;} public boolean isActive(){return active;}
}
