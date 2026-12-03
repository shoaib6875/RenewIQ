package com.example.renewiq_backend.controller;
import com.example.renewiq_backend.service.DashboardService;import org.springframework.web.bind.annotation.*;import java.util.Map;
@RestController @RequestMapping("/api/dashboard") public class DashboardController {private final DashboardService service;public DashboardController(DashboardService s){service=s;}@GetMapping public Map<String,Object> dashboard(){return service.dashboard();}}
