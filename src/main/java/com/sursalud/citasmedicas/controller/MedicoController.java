package com.sursalud.citasmedicas.controller;

import com.sursalud.citasmedicas.entity.Medico;
import com.sursalud.citasmedicas.service.MedicoService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/medicos")
public class MedicoController {

    private final MedicoService medicoService;

    public MedicoController(MedicoService medicoService) {
        this.medicoService = medicoService;
    }

    @GetMapping
    public List<Medico> listarMedicos() {
        return medicoService.listarMedicos();
    }

    @PostMapping
    public Medico crearMedico(@Valid @RequestBody Medico medico) {
        return medicoService.crearMedico(medico);
    }
}