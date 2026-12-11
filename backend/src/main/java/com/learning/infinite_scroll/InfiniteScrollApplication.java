package com.learning.infinite_scroll;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class InfiniteScrollApplication {

    public static void main(String[] args) {
        SpringApplication.run(InfiniteScrollApplication.class, args);
    }
}