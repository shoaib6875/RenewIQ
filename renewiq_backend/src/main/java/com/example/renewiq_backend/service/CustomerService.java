package com.example.renewiq_backend.service;
import com.example.renewiq_backend.audit.Auditable;import com.example.renewiq_backend.dto.ApiDtos.*;import com.example.renewiq_backend.entity.Customer;import com.example.renewiq_backend.repository.CustomerRepository;import org.springframework.stereotype.Service;import org.springframework.transaction.annotation.Transactional;import java.time.LocalDate;import java.util.*;
@Service public class CustomerService {
 private final CustomerRepository repo;public CustomerService(CustomerRepository r){repo=r;}
 @Transactional(readOnly=true)public List<CustomerDto> list(){return repo.findAllByTenantId(TenantService.requireTenantId()).stream().map(ApiMapper::customer).toList();}
 private String status(String value){String s=value==null?"active":value.toLowerCase();if(!Set.of("active","inactive","churned").contains(s))throw new IllegalArgumentException("status must be active, inactive, or churned");return s;}
 @Transactional @Auditable(action="CREATE",entityType="customer")public Customer create(CustomerRequest r){return repo.save(new Customer(TenantService.requireTenantId(),r.name().trim(),r.email().trim(),r.phone(),status(r.status()),LocalDate.now(),r.notes()));}
 @Transactional @Auditable(action="UPDATE",entityType="customer")public Customer update(Long id,CustomerRequest r){Customer c=repo.findByIdAndTenantId(id,TenantService.requireTenantId()).orElseThrow(()->new ResourceNotFoundException("Customer not found"));c.update(r.name().trim(),r.email().trim(),r.phone(),status(r.status()),r.notes());return c;}
 @Transactional @Auditable(action="DELETE",entityType="customer")public Long delete(Long id){Customer c=repo.findByIdAndTenantId(id,TenantService.requireTenantId()).orElseThrow(()->new ResourceNotFoundException("Customer not found"));repo.delete(c);return id;}
}
