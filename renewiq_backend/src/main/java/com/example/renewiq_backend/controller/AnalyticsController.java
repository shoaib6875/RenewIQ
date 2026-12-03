package com.example.renewiq_backend.controller;
import com.example.renewiq_backend.service.DashboardService;import org.springframework.web.bind.annotation.*;import java.util.Map;
@RestController @RequestMapping("/api/analytics") public class AnalyticsController {private final DashboardService service;public AnalyticsController(DashboardService s){service=s;}@GetMapping public Map<String,Object> analytics(){return service.analytics();}}
