package com.example.renewiq_backend.service;
import com.example.renewiq_backend.security.TenantContext;
public final class TenantService {private TenantService(){}public static Long requireTenantId(){Long id=TenantContext.getTenantId();if(id==null)throw new org.springframework.security.access.AccessDeniedException("Tenant context is missing");return id;}}
