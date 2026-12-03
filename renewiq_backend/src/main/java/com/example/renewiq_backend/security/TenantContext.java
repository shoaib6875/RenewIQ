package com.example.renewiq_backend.security;
public final class TenantContext {
 private static final ThreadLocal<Long> TENANT = new ThreadLocal<>();
 private TenantContext() {}
 public static void setTenantId(Long id){TENANT.set(id);} public static Long getTenantId(){return TENANT.get();} public static void clear(){TENANT.remove();}
}
