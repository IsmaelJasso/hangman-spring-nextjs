package com.ismael.hangman;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
// This tells Spring to scan its own folder AND your config folder
@ComponentScan(basePackages = {"com.ismael.hangman", "config"}) 
public class HangmanApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(HangmanApiApplication.class, args);
    }
}