package com.example.renewiq_backend.controller;

import com.example.renewiq_backend.entity.*;
import com.example.renewiq_backend.repository.*;
import com.example.renewiq_backend.entity.Plan;
import com.example.renewiq_backend.security.*;
import jakarta.validation.Valid;import jakarta.validation.constraints.*;
import org.springframework.http.*;import org.springframework.security.crypto.password.PasswordEncoder;import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController @RequestMapping("/api/auth")
public class AuthController {
 private final UserRepository users;private final TenantRepository tenants;private final PlanRepository plans;private final PasswordEncoder encoder;private final JwtService jwt;
 public AuthController(UserRepository users,TenantRepository tenants,PlanRepository plans,PasswordEncoder encoder,JwtService jwt){this.users=users;this.tenants=tenants;this.plans=plans;this.encoder=encoder;this.jwt=jwt;}
 public record RegisterRequest(@NotBlank @Size(max=160) String businessName,@NotBlank @Size(max=160) String name,@NotBlank @Email String email,@NotBlank @Size(min=6,max=100) String password){}
 public record LoginRequest(@NotBlank @Email String email,@NotBlank String password){}
 private Map<String,Object> response(User u){return Map.of("token",jwt.issue(u.getId(),u.getTenant().getId(),u.getRole(),u.getEmail()),"user",profile(u));}
 private Map<String,Object> profile(User u){return Map.of("id",u.getId(),"tenantId",u.getTenant().getId(),"businessName",u.getTenant().getName(),"fullName",u.getFullName(),"email",u.getEmail(),"role",u.getRole());}
 @PostMapping("/register") @org.springframework.transaction.annotation.Transactional public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest r){if(users.findByEmailIgnoreCase(r.email()).isPresent()||tenants.findByEmailIgnoreCase(r.email()).isPresent())return ResponseEntity.status(409).body(Map.of("message","Email already registered"));Tenant tenant=tenants.save(new Tenant(r.businessName().trim(),r.email().trim().toLowerCase(),r.name().trim()));User user=users.save(new User(tenant,r.name().trim(),r.email().trim(),encoder.encode(r.password()),"ADMIN"));plans.save(new Plan(tenant.getId(),"Basic Monthly",new java.math.BigDecimal("999.00"),"monthly","Starter plan",java.util.List.of("Core access"),true));return ResponseEntity.status(HttpStatus.CREATED).body(response(user));}
 @PostMapping("/login") public ResponseEntity<?> login(@Valid @RequestBody LoginRequest r){User u=users.findByEmailIgnoreCase(r.email()).orElse(null);if(u==null||!u.isActive()||!encoder.matches(r.password(),u.getPasswordHash()))return ResponseEntity.status(401).body(Map.of("message","Invalid email or password"));return ResponseEntity.ok(response(u));}
 @GetMapping("/me") public ResponseEntity<?> me(){Long tenantId=TenantContext.getTenantId();if(tenantId==null)return ResponseEntity.status(401).build();return users.findByEmailIgnoreCase(org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getName()).map(u->ResponseEntity.ok(profile(u))).orElseGet(()->ResponseEntity.status(401).build());}
}
