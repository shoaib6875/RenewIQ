package com.example.renewiq_backend.config;
import net.javacrumbs.shedlock.core.LockProvider;import net.javacrumbs.shedlock.provider.jdbctemplate.JdbcTemplateLockProvider;import net.javacrumbs.shedlock.spring.annotation.EnableSchedulerLock;import org.springframework.context.annotation.*;import org.springframework.jdbc.core.JdbcTemplate;import org.springframework.scheduling.annotation.EnableScheduling;
@Configuration @EnableScheduling @EnableSchedulerLock(defaultLockAtMostFor="PT15M") public class SchedulingConfig {
 @Bean public LockProvider lockProvider(JdbcTemplate jdbc){return new JdbcTemplateLockProvider(JdbcTemplateLockProvider.Configuration.builder().withJdbcTemplate(jdbc).usingDbTime().build());}
}
