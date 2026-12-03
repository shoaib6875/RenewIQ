package com.example.renewiq_backend.security;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Service
public class JwtService {
 private final SecretKey key; private final long expiration;
 public JwtService(@Value("${renewiq.jwt.secret}") String secret,@Value("${renewiq.jwt.expiration-ms}") long expiration){if(secret==null||secret.getBytes(StandardCharsets.UTF_8).length<64)throw new IllegalArgumentException("JWT_SECRET must contain at least 64 UTF-8 bytes");this.key=Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));this.expiration=expiration;}
 public String issue(Long userId,Long tenantId,String role,String email){Date now=new Date();return Jwts.builder().subject(email).claim("user_id",userId).claim("tenant_id",tenantId).claim("role",role).issuedAt(now).expiration(new Date(now.getTime()+expiration)).signWith(key).compact();}
 public io.jsonwebtoken.Claims parse(String token){return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();}
}
