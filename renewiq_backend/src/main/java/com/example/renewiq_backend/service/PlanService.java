package com.example.renewiq_backend.service;
import com.example.renewiq_backend.audit.Auditable;import com.example.renewiq_backend.dto.ApiDtos.*;import com.example.renewiq_backend.entity.Plan;import com.example.renewiq_backend.repository.PlanRepository;import org.springframework.stereotype.Service;import org.springframework.transaction.annotation.Transactional;import java.util.*;
@Service public class PlanService {
 private final PlanRepository repo;private static final Set<String> INTERVALS=Set.of("monthly","quarterly","yearly");public PlanService(PlanRepository r){repo=r;}
 private void validate(PlanRequest r){if(!INTERVALS.contains(r.interval()))throw new IllegalArgumentException("interval must be monthly, quarterly, or yearly");}
 @Transactional(readOnly=true)public List<PlanDto> list(){return repo.findAllByTenantId(TenantService.requireTenantId()).stream().map(ApiMapper::plan).toList();}
 @Transactional @Auditable(action="CREATE",entityType="plan")public Plan create(PlanRequest r){validate(r);return repo.save(new Plan(TenantService.requireTenantId(),r.name().trim(),r.price(),r.interval(),r.description(),r.features(),r.active()==null||r.active()));}
 @Transactional @Auditable(action="UPDATE",entityType="plan")public Plan update(Long id,PlanRequest r){validate(r);Plan p=repo.findByIdAndTenantId(id,TenantService.requireTenantId()).orElseThrow(()->new ResourceNotFoundException("Plan not found"));p.update(r.name().trim(),r.price(),r.interval(),r.description(),r.features(),r.active()==null||r.active());return p;}
 @Transactional @Auditable(action="DELETE",entityType="plan")public Long delete(Long id){Plan p=repo.findByIdAndTenantId(id,TenantService.requireTenantId()).orElseThrow(()->new ResourceNotFoundException("Plan not found"));repo.delete(p);return id;}
}
