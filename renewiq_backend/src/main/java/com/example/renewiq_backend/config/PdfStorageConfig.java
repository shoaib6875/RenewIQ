package com.example.renewiq_backend.config;
import com.example.renewiq_backend.service.InvoicePdfStorage;import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;import org.springframework.context.annotation.*;import org.springframework.beans.factory.annotation.Value;import software.amazon.awssdk.regions.Region;import software.amazon.awssdk.services.s3.S3Client;import software.amazon.awssdk.services.s3.model.*;import java.io.ByteArrayInputStream;
@Configuration public class PdfStorageConfig {
 @Bean(destroyMethod="close") @ConditionalOnProperty(name="renewiq.pdf.s3.enabled",havingValue="true") S3Client s3Client(@Value("${renewiq.pdf.s3.region:ap-south-1}")String region){return S3Client.builder().region(Region.of(region)).build();}
 @Bean @ConditionalOnProperty(name="renewiq.pdf.s3.enabled",havingValue="true") InvoicePdfStorage s3PdfStorage(S3Client client,@Value("${renewiq.pdf.s3.bucket:}")String bucket){return (invoice,pdf)->{if(bucket.isBlank())return;client.putObject(PutObjectRequest.builder().bucket(bucket).key("invoices/"+invoice.getTenantId()+"/"+invoice.getInvoiceNumber()+".pdf").contentType("application/pdf").build(),software.amazon.awssdk.core.sync.RequestBody.fromBytes(pdf));};}
 @Bean @ConditionalOnProperty(name="renewiq.pdf.s3.enabled",havingValue="false",matchIfMissing=true) InvoicePdfStorage localPdfStorage(){return (invoice,pdf)->{};}
}
