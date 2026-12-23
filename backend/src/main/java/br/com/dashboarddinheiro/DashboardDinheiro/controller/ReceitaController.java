package br.com.dashboarddinheiro.DashboardDinheiro.controller;

import br.com.dashboarddinheiro.DashboardDinheiro.model.Receita;
import br.com.dashboarddinheiro.DashboardDinheiro.service.ReceitaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

@RestController
@RequestMapping("/receita")
@CrossOrigin(origins = "http://localhost:3000")
public class ReceitaController {
    @Autowired
    private ReceitaService receitaService;
    @PostMapping("/post")
    ResponseEntity<Receita> criarReceita(@RequestBody Receita receita){
        Receita receitaSalva = receitaService.salvar(receita);
        return ResponseEntity.ok(receitaSalva);
    }

    @PutMapping("/put")
    ResponseEntity<Receita> editarReceita(@PathVariable Long id, @RequestBody Receita receita){
        Receita receitaAtualizada = receitaService.Atualizar(id, receita);
        return ResponseEntity.ok(receitaAtualizada);
    }


}
