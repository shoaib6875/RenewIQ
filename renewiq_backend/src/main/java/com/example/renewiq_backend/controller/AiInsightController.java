package com.example.renewiq_backend.controller;
import com.example.renewiq_backend.dto.AiInsightDto;import com.example.renewiq_backend.service.AiInsightService;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestController @RequestMapping("/api/ai-insights") public class AiInsightController {private final AiInsightService service;public AiInsightController(AiInsightService s){service=s;}@GetMapping public List<AiInsightDto> list(){return service.list();}@PostMapping("/generate") public List<AiInsightDto> generate(){return service.generate();}}
