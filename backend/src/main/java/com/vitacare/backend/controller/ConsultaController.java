package com.vitacare.backend.controller;

import com.vitacare.backend.dto.ConsultaRequest;
import com.vitacare.backend.entity.Consulta;
import com.vitacare.backend.service.ConsultaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/consultas")
@Tag(name = "Consultas", description = "Operações CRUD protegidas para agendamento de consultas médicas")
public class ConsultaController {

    private final ConsultaService consultaService;

    public ConsultaController(ConsultaService consultaService) {
        this.consultaService = consultaService;
    }

    @GetMapping
    @Operation(summary = "Listar todas as consultas")
    public List<Consulta> listarTodas() {
        return consultaService.listarTodas();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar consulta por ID")
    public Consulta buscarPorId(@PathVariable Long id) {
        return consultaService.buscarPorId(id);
    }

    @PostMapping
    @Operation(summary = "Agendar nova consulta")
    public ResponseEntity<Consulta> criar(@RequestBody ConsultaRequest dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(consultaService.criar(dto));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualizar consulta existente")
    public Consulta atualizar(@PathVariable Long id, @RequestBody ConsultaRequest dto) {
        return consultaService.atualizar(id, dto);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Excluir consulta")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        consultaService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}