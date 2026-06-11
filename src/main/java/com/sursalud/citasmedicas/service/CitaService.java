package com.sursalud.citasmedicas.service;

import com.sursalud.citasmedicas.dto.CitaRequest;
import com.sursalud.citasmedicas.entity.Cita;
import com.sursalud.citasmedicas.entity.Medico;
import com.sursalud.citasmedicas.entity.Paciente;
import com.sursalud.citasmedicas.repository.CitaRepository;
import com.sursalud.citasmedicas.repository.MedicoRepository;
import com.sursalud.citasmedicas.repository.PacienteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CitaService {

    private final CitaRepository citaRepository;
    private final PacienteRepository pacienteRepository;
    private final MedicoRepository medicoRepository;

    public CitaService(CitaRepository citaRepository,
                       PacienteRepository pacienteRepository,
                       MedicoRepository medicoRepository) {
        this.citaRepository = citaRepository;
        this.pacienteRepository = pacienteRepository;
        this.medicoRepository = medicoRepository;
    }

    public List<Cita> listarCitas() {
        return citaRepository.findAll();
    }

    public Cita crearCita(CitaRequest citaRequest) {
        Paciente paciente = pacienteRepository.findById(citaRequest.getPacienteId())
                .orElseThrow(() -> new RuntimeException("Paciente no encontrado con ID: " + citaRequest.getPacienteId()));

        Medico medico = medicoRepository.findById(citaRequest.getMedicoId())
                .orElseThrow(() -> new RuntimeException("Médico no encontrado con ID: " + citaRequest.getMedicoId()));

        boolean citaDuplicada = citaRepository.existsByMedicoIdAndFechaAndHoraAndEstado(
                citaRequest.getMedicoId(),
                citaRequest.getFecha(),
                citaRequest.getHora(),
                "PROGRAMADA"
        );

        if (citaDuplicada) {
            throw new RuntimeException("El médico ya tiene una cita programada en esa fecha y hora");
        }

        Cita cita = new Cita();
        cita.setFecha(citaRequest.getFecha());
        cita.setHora(citaRequest.getHora());
        cita.setEstado("PROGRAMADA");
        cita.setPaciente(paciente);
        cita.setMedico(medico);

        return citaRepository.save(cita);
    }

    public Cita cancelarCita(Long id) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cita no encontrada con ID: " + id));

        cita.setEstado("CANCELADA");

        return citaRepository.save(cita);
    }
}