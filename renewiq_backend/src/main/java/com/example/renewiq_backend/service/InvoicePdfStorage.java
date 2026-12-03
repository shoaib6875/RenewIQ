package com.example.renewiq_backend.service;
import com.example.renewiq_backend.entity.Invoice;
public interface InvoicePdfStorage {void upload(Invoice invoice,byte[] pdf)throws Exception;}
