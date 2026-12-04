package com.vitacare.backend.controller;

import com.vitacare.backend.entity.Medico;
import com.vitacare.backend.repository.MedicoRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicos")
@Tag(name = "Médicos", description = "Gerenciamento de médicos vinculados às consultas")
public class MedicoController {

    private final MedicoRepository medicoRepository;

    public MedicoController(MedicoRepository medicoRepository) {
        this.medicoRepository = medicoRepository;
    }

    @GetMapping
    @Operation(summary = "Listar todos os médicos")
    public List<Medico> listar() {
        return medicoRepository.findAll();
    }

    @PostMapping
    @Operation(summary = "Cadastrar um novo médico")
    public ResponseEntity<Medico> criar(@RequestBody Medico medico) {
        return ResponseEntity.status(HttpStatus.CREATED).body(medicoRepository.save(medico));
    }
}