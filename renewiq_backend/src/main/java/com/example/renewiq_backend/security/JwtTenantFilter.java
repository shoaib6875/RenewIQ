package com.example.renewiq_backend.security;

import com.example.renewiq_backend.repository.UserRepository;
import jakarta.servlet.*;import jakarta.servlet.http.*;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;import java.util.List;

@Component
public class JwtTenantFilter extends OncePerRequestFilter {
 private final JwtService jwt; private final UserRepository users;
 public JwtTenantFilter(JwtService jwt,UserRepository users){this.jwt=jwt;this.users=users;}
 @Override protected void doFilterInternal(HttpServletRequest request,HttpServletResponse response,FilterChain chain)throws ServletException,IOException{
  try {String h=request.getHeader("Authorization");if(h!=null&&h.startsWith("Bearer ")){var claims=jwt.parse(h.substring(7));Long tenantId=((Number)claims.get("tenant_id")).longValue();String email=claims.getSubject();String role=claims.get("role",String.class);var user=users.findByEmailIgnoreCase(email).orElse(null);if(user!=null&&user.isActive()&&user.getTenant().getId().equals(tenantId)&&user.getRole().equals(role)){TenantContext.setTenantId(tenantId);SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(email,null,List.of(new SimpleGrantedAuthority("ROLE_"+role))));}}chain.doFilter(request,response);
  }catch(Exception ex){SecurityContextHolder.clearContext();response.sendError(HttpServletResponse.SC_UNAUTHORIZED,"Invalid or expired token");}finally{TenantContext.clear();}
 }
}
