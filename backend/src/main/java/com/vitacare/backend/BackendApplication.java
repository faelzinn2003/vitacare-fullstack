package com.vitacare.backend;

import com.vitacare.backend.entity.Medico;
import com.vitacare.backend.repository.MedicoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class BackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }

    @Bean
    CommandLineRunner seedDatabase(MedicoRepository medicoRepository) {
        return args -> {
            if (medicoRepository.count() == 0) {
                medicoRepository.save(new Medico("Dra. Camila Rocha", "Cardiologia", "CRM-MG 45120"));
                medicoRepository.save(new Medico("Dr. Rafael Mendes", "Ortopedia", "CRM-MG 51890"));
                medicoRepository.save(new Medico("Dra. Beatriz Lima", "Dermatologia", "CRM-MG 60344"));
            }
        };
    }
}