package br.com.dashboarddinheiro.DashboardDinheiro.controller;

import br.com.dashboarddinheiro.DashboardDinheiro.model.Despesa;
import br.com.dashboarddinheiro.DashboardDinheiro.service.DespesaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/despesa")
@CrossOrigin(origins = "http://localhost:3000")
public class DespesaController {
    @Autowired
    private DespesaService despesaService;

    @PostMapping("/post")
    ResponseEntity<Despesa> salvar(@RequestBody Despesa despesa){
        Despesa despesaSalva = despesaService.Salvar(despesa);
        return ResponseEntity.ok(despesaSalva);
    }
}
