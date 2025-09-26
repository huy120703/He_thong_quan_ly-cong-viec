package com.example.land_system.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable()) // Tắt CSRF
                .authorizeHttpRequests(auth -> auth
                        // Cho phép tất cả các request OPTIONS (giải quyết lỗi CORS)
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                        // Cho phép truy cập tất cả các API mà không cần xác thực
                        .requestMatchers("/api/**").permitAll()
                        .requestMatchers("/swagger-ui/**", "/v3/api-docs/**", "/swagger-resources/**", "/webjars/**").permitAll()

                        // Cho phép mọi request ẩn danh (không yêu cầu login)
                        .anyRequest().anonymous()
                )
                .sessionManagement(session -> session.disable()) // Tắt session
                .httpBasic(httpBasic -> httpBasic.disable()) // Tắt HTTP Basic Auth
                .formLogin(formLogin -> formLogin.disable()); // Tắt Form Login

        return http.build();
    }
}
