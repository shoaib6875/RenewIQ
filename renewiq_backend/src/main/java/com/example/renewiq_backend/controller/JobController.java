package com.example.renewiq_backend.controller;
import com.example.renewiq_backend.service.RenewalJobService;import org.springframework.web.bind.annotation.*;import java.util.Map;
@RestController @RequestMapping("/api/jobs") public class JobController {private final RenewalJobService jobs;public JobController(RenewalJobService j){jobs=j;}@PostMapping("/run-renewals") public Map<String,Object> runRenewals(){return jobs.runForCurrentTenant();}}
