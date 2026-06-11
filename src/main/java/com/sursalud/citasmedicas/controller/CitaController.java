package com.sursalud.citasmedicas.controller;

import com.sursalud.citasmedicas.dto.CitaRequest;
import com.sursalud.citasmedicas.entity.Cita;
import com.sursalud.citasmedicas.service.CitaService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/citas")
public class CitaController {

    private final CitaService citaService;

    public CitaController(CitaService citaService) {
        this.citaService = citaService;
    }

    @GetMapping
    public List<Cita> listarCitas() {
        return citaService.listarCitas();
    }

    @PostMapping
    public Cita crearCita(@Valid @RequestBody CitaRequest citaRequest) {
        return citaService.crearCita(citaRequest);
    }

    @DeleteMapping("/{id}")
    public Cita cancelarCita(@PathVariable Long id) {
        return citaService.cancelarCita(id);
    }
}