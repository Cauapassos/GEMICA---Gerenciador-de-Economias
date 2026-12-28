package br.com.dashboarddinheiro.DashboardDinheiro.controller;

import br.com.dashboarddinheiro.DashboardDinheiro.Dto.LoginDTO;
import br.com.dashboarddinheiro.DashboardDinheiro.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginDTO dados){
        boolean autenticado = authService.Autenticar(dados.getEmail(), dados.getSenha());
        if(autenticado){
            return ResponseEntity.ok(
                    Map.of("Mensagem",  "login autenticado com sucesso")
            );
        }
        return ResponseEntity.status(401).body(Map.of("Mensagem", "Email ou senha incorreta"));
    }
}
