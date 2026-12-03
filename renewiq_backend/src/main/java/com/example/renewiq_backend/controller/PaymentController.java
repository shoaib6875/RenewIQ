package com.example.renewiq_backend.controller;
import com.example.renewiq_backend.dto.ApiDtos.PaymentDto;import com.example.renewiq_backend.service.BillingService;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestController @RequestMapping("/api/payments") public class PaymentController {private final BillingService billing;public PaymentController(BillingService b){billing=b;}@GetMapping public List<PaymentDto> list(){return billing.payments();}}
