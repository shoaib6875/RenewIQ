package com.example.renewiq_backend.controller;
import com.example.renewiq_backend.service.DashboardService;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestController @RequestMapping("/api/activities") public class ActivityController {private final DashboardService service;public ActivityController(DashboardService s){service=s;}@GetMapping public List<Map<String,Object>> activities(){return service.recentActivities();}}
