package com.example.renewiq_backend.audit;
import java.lang.annotation.*;
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) public @interface Auditable {String action();String entityType();}
