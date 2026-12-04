package com.vitacare.backend.dto;

import java.time.LocalDateTime;

public record ConsultaRequest(
    String paciente,
    LocalDateTime dataHora,
    String status,
    String observacoes,
    Long medicoId
) {}