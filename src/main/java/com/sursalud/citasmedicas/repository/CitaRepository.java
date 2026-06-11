package com.sursalud.citasmedicas.repository;

import com.sursalud.citasmedicas.entity.Cita;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;

public interface CitaRepository extends JpaRepository<Cita, Long> {

    boolean existsByMedicoIdAndFechaAndHoraAndEstado(
            Long medicoId,
            LocalDate fecha,
            LocalTime hora,
            String estado
    );
}