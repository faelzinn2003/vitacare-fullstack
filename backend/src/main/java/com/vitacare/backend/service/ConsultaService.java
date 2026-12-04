package com.vitacare.backend.service;

import com.vitacare.backend.dto.ConsultaRequest;
import com.vitacare.backend.entity.Consulta;
import com.vitacare.backend.entity.Medico;
import com.vitacare.backend.repository.ConsultaRepository;
import com.vitacare.backend.repository.MedicoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ConsultaService {

    private final ConsultaRepository consultaRepository;
    private final MedicoRepository medicoRepository;

    public ConsultaService(ConsultaRepository consultaRepository, MedicoRepository medicoRepository) {
        this.consultaRepository = consultaRepository;
        this.medicoRepository = medicoRepository;
    }

    public List<Consulta> listarTodas() {
        return consultaRepository.findAll();
    }

    public Consulta buscarPorId(Long id) {
        return consultaRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Consulta não encontrada"));
    }

    public Consulta criar(ConsultaRequest dto) {
        Medico medico = medicoRepository.findById(dto.medicoId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Médico não encontrado"));

        Consulta consulta = new Consulta();
        consulta.setPaciente(dto.paciente());
        consulta.setDataHora(dto.dataHora());
        consulta.setStatus(dto.status() != null ? dto.status() : "AGENDADA");
        consulta.setObservacoes(dto.observacoes());
        consulta.setMedico(medico);

        return consultaRepository.save(consulta);
    }

    public Consulta atualizar(Long id, ConsultaRequest dto) {
        Consulta consulta = buscarPorId(id);
        Medico medico = medicoRepository.findById(dto.medicoId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Médico não encontrado"));

        consulta.setPaciente(dto.paciente());
        consulta.setDataHora(dto.dataHora());
        consulta.setStatus(dto.status());
        consulta.setObservacoes(dto.observacoes());
        consulta.setMedico(medico);

        return consultaRepository.save(consulta);
    }

    public void deletar(Long id) {
        Consulta consulta = buscarPorId(id);
        consultaRepository.delete(consulta);
    }
}