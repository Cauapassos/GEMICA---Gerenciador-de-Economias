package br.com.dashboarddinheiro.DashboardDinheiro.service;

import br.com.dashboarddinheiro.DashboardDinheiro.model.Receita;
import br.com.dashboarddinheiro.DashboardDinheiro.repository.ReceitaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

@Service
public class ReceitaService {
    @Autowired
    private ReceitaRepository receitaRepository;

    public ReceitaService(ReceitaRepository receitaRepository){
        this.receitaRepository = receitaRepository;
    }

    public Receita salvar(Receita receita){
        return receitaRepository.save(receita);
    }

    public Receita Atualizar(Long id, Receita dadosNovos){
        Receita receita = receitaRepository.findById(id).orElseThrow(() -> new RuntimeException("Usuario nao encontrado"));
        receitaRepository.findById(id);
        receita.setValor(dadosNovos.getValor());
        return receitaRepository.save(receita);
    }
}
