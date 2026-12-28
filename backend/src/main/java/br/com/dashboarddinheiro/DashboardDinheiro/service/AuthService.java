package br.com.dashboarddinheiro.DashboardDinheiro.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final JdbcTemplate jdbcTemplate;

    public AuthService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public boolean Autenticar(String email, String senha) {
        String sql = "SELECT * FROM 'user' WHERE email = ? and senha = ?";

        Integer resultado = jdbcTemplate.queryForObject(sql,  Integer.class, email, senha);

        return resultado != null && resultado > 0;
    }

}
