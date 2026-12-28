package br.com.dashboarddinheiro.DashboardDinheiro.repository;

import br.com.dashboarddinheiro.DashboardDinheiro.model.Categoria;
import br.com.dashboarddinheiro.DashboardDinheiro.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
    List<Categoria> findByNome(String nome);
}
