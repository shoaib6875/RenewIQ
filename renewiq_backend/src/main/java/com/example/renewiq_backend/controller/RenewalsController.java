package com.example.renewiq_backend.controller;
import com.example.renewiq_backend.service.DashboardService;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestController @RequestMapping("/api/renewals") public class RenewalsController {private final DashboardService service;public RenewalsController(DashboardService s){service=s;}@GetMapping public List<Map<String,Object>> renewals(){return service.renewals();}}
