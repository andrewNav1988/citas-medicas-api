package com.sursalud.citasmedicas.controller;

import com.sursalud.citasmedicas.entity.Paciente;
import com.sursalud.citasmedicas.service.PacienteService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pacientes")
public class PacienteController {

    private final PacienteService pacienteService;

    public PacienteController(PacienteService pacienteService) {
        this.pacienteService = pacienteService;
    }

    @GetMapping
    public List<Paciente> listarPacientes() {
        return pacienteService.listarPacientes();
    }

    @PostMapping
    public Paciente crearPaciente(@Valid @RequestBody Paciente paciente) {
        return pacienteService.crearPaciente(paciente);
    }
}