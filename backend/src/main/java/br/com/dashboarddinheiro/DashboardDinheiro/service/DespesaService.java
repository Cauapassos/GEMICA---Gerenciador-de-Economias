package br.com.dashboarddinheiro.DashboardDinheiro.service;

import br.com.dashboarddinheiro.DashboardDinheiro.controller.DespesaController;
import br.com.dashboarddinheiro.DashboardDinheiro.model.Despesa;
import br.com.dashboarddinheiro.DashboardDinheiro.repository.DespesaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DespesaService {
    @Autowired
    private DespesaRepository despesaRepository;
    public DespesaService(DespesaRepository despesaRepository){
        this.despesaRepository = despesaRepository;
    }

    public Despesa Salvar(Despesa despesa){
        return despesaRepository.save(despesa);
    }

    public Despesa Atualizar(Long id, Despesa dadosNovos){
        Despesa despesa = despesaRepository.findById(id).orElseThrow(() -> new RuntimeException("Usuario nao encontrado"));
        despesaRepository.findById(id);
        despesa.setValor(dadosNovos.getValor());
        return despesaRepository.save(despesa);
    }

    public List<Despesa> buscarPorCategoria(String nomeCategoria){
        return despesaRepository.findByCategoria(nomeCategoria);
    }
}
