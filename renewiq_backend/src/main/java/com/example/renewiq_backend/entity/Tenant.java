package com.example.renewiq_backend.entity;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity @Table(name="tenants")
public class Tenant {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String name;
 @Column(nullable=false,unique=true) private String email;
 @Column(name="owner_name",nullable=false) private String ownerName;
 @Column(name="created_at",nullable=false) private OffsetDateTime createdAt;
 protected Tenant() {}
 public Tenant(String name,String email,String ownerName){this.name=name;this.email=email;this.ownerName=ownerName;this.createdAt=OffsetDateTime.now();}
 public Long getId(){return id;} public String getName(){return name;} public String getEmail(){return email;} public String getOwnerName(){return ownerName;}
}
