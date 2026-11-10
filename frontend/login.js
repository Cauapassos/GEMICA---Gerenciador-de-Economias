// =====================================
// SELEÇÃO DE ELEMENTOS DO DOM
// =====================================
const sections = document.querySelectorAll('.section');
const navBtns = document.querySelectorAll('.nav-btn');
const messageContainer = document.getElementById('messageContainer');

// Entrar
const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginBtn = document.getElementById('loginBtn');

// Criar conta
const registerForm = document.getElementById('registerForm');
const registerName = document.getElementById('registerName');
const registerEmail = document.getElementById('registerEmail');
const registerBirth = document.getElementById('registerBirth');
const registerPassword = document.getElementById('registerPassword');
const registerBtn = document.getElementById('registerBtn');

// Esqueci a senha
const forgotForm = document.getElementById('forgotForm');
const forgotEmail = document.getElementById('forgotEmail');
const forgotBtn = document.getElementById('forgotBtn');


// =====================================
// CONFIGURAÇÃO
// =====================================
const API_URL = 'http://localhost:8080';


// =====================================
// FUNÇÕES UTILITÁRIAS
// =====================================
function showMessage(message, type = 'info') {
    const messageEl = document.createElement('div');

    messageEl.className = `message ${type}`;
    messageEl.textContent = message;

    messageContainer.innerHTML = '';
    messageContainer.appendChild(messageEl);

    setTimeout(() => {
        messageEl.remove();
    }, 4000);
}

function setLoading(button, loading, label) {
    button.disabled = loading;
    button.textContent = label;
}

function todayISO() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
}

async function postJson(path, body) {
    const response = await fetch(`${API_URL}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    const data = await response.json().catch(() => ({}));
    return { response, data };
}

// Salva o usuário (sem senha) e vai para o dashboard
function entrar(usuario) {
    delete usuario.senha;
    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
    window.location.href = 'dashboard.html';
}


// =====================================
// NAVEGAÇÃO E TEMA
// =====================================
function showSection(name) {
    sections.forEach(s => s.classList.toggle('section-active', s.id === `${name}Section`));

    // "Esqueci a senha" faz parte do fluxo de entrar
    const activeNav = name === 'forgot' ? 'login' : name;
    navBtns.forEach(b => b.classList.toggle('nav-btn-active', b.dataset.go === activeNav));

    messageContainer.innerHTML = '';
}

function initTheme() {
    const toggle = document.getElementById('themeToggle');
    toggle.checked = document.documentElement.dataset.theme === 'dark';

    toggle.addEventListener('change', () => {
        const tema = toggle.checked ? 'dark' : 'light';
        document.documentElement.dataset.theme = tema;
        try {
            localStorage.setItem('gemicaTheme', tema);
        } catch (e) { /* sem storage disponível: o tema vale só nesta visita */ }
    });
}

function initPasswordToggles() {
    document.querySelectorAll('.toggle-pass').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = document.getElementById(btn.dataset.target);
            const mostrar = input.type === 'password';

            input.type = mostrar ? 'text' : 'password';
            btn.textContent = mostrar ? 'Ocultar' : 'Mostrar';
        });
    });
}


// =====================================
// VALIDAÇÕES
// =====================================
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);
}

function validateLoginForm() {
    if (!loginEmail.value.trim() || !loginPassword.value) {
        showMessage('Preencha email e senha', 'error');
        return false;
    }

    if (!isValidEmail(loginEmail.value.trim())) {
        showMessage('Email inválido', 'error');
        return false;
    }

    return true;
}

function validateRegisterForm() {
    const name = registerName.value.trim();
    const email = registerEmail.value.trim();
    const birth = registerBirth.value;
    const password = registerPassword.value.trim();

    if (!name || !email || !birth || !password) {
        showMessage('Preencha todos os campos', 'error');
        return false;
    }

    if (!isValidEmail(email)) {
        showMessage('Email inválido', 'error');
        return false;
    }

    // Datas no formato AAAA-MM-DD podem ser comparadas como texto
    if (birth > todayISO()) {
        showMessage('A data de nascimento não pode ser no futuro', 'error');
        return false;
    }

    if (birth < '1900-01-01') {
        showMessage('Data de nascimento inválida', 'error');
        return false;
    }

    if (password.length < 6) {
        showMessage('Senha deve ter no mínimo 6 caracteres', 'error');
        return false;
    }

    return true;
}


// =====================================
// API - ENTRAR
// =====================================
async function handleLogin(e) {
    e.preventDefault();

    if (!validateLoginForm()) {
        return;
    }

    let redirecionando = false;
    setLoading(loginBtn, true, 'Entrando...');

    try {
        // POST /user/login
        const { response, data } = await postJson('/user/login', {
            email: loginEmail.value.trim(),
            senha: loginPassword.value
        });

        if (response.ok) {
            redirecionando = true;
            entrar(data);
        } else if (response.status === 401) {
            // Mensagem única: não revela se o email existe
            showMessage('Email ou senha incorretos', 'error');
        } else {
            showMessage(data.message || 'Não foi possível entrar. Tente novamente.', 'error');
        }

    } catch (error) {
        showMessage(`Erro ao conectar com servidor: ${error.message}`, 'error');
        console.error('Erro ao entrar:', error);

    } finally {
        if (!redirecionando) {
            setLoading(loginBtn, false, 'Entrar');
        }
    }
}


// =====================================
// API - CRIAR CONTA
// =====================================
async function handleRegister(e) {
    e.preventDefault();

    if (!validateRegisterForm()) {
        return;
    }

    const userData = {
        nome: registerName.value.trim(),
        email: registerEmail.value.trim(),
        dataNascimento: registerBirth.value,
        senha: registerPassword.value.trim()
    };

    let redirecionando = false;
    setLoading(registerBtn, true, 'Criando...');

    try {
        // POST /user/post
        const { response, data } = await postJson('/user/post', userData);

        if (response.ok) {
            redirecionando = true;
            entrar(data);
        } else {
            showMessage(
                data.message || 'Não foi possível criar o usuário. O email pode já estar cadastrado.',
                'error'
            );
        }

    } catch (error) {
        showMessage(`Erro ao conectar com servidor: ${error.message}`, 'error');
        console.error('Erro ao criar usuário:', error);

    } finally {
        if (!redirecionando) {
            setLoading(registerBtn, false, 'Criar Usuário');
        }
    }
}


// =====================================
// API - ESQUECI A SENHA
// =====================================
async function handleForgot(e) {
    e.preventDefault();

    const email = forgotEmail.value.trim();

    if (!isValidEmail(email)) {
        showMessage('Informe um email válido', 'error');
        return;
    }

    setLoading(forgotBtn, true, 'Enviando...');

    try {
        // POST /user/esqueci-senha (o servidor deve responder 200 exista o email ou não)
        const { response, data } = await postJson('/user/esqueci-senha', { email });

        if (response.ok) {
            showMessage(
                data.message || 'Se o email estiver cadastrado, você receberá as instruções para redefinir a senha.',
                'success'
            );
        } else if (response.status === 404) {
            showMessage('A recuperação de senha ainda não está disponível no servidor.', 'info');
        } else {
            showMessage(data.message || 'Não foi possível enviar as instruções.', 'error');
        }

    } catch (error) {
        showMessage(`Erro ao conectar com servidor: ${error.message}`, 'error');
        console.error('Erro ao recuperar senha:', error);

    } finally {
        setLoading(forgotBtn, false, 'Enviar instruções');
    }
}


// =====================================
// EVENT LISTENERS
// =====================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initPasswordToggles();

    // Não permite escolher uma data de nascimento futura
    registerBirth.max = todayISO();

    // Botões e links que trocam de tela (data-go="login|register|forgot")
    document.querySelectorAll('[data-go]').forEach(el => {
        el.addEventListener('click', () => showSection(el.dataset.go));
    });

    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);
    forgotForm.addEventListener('submit', handleForgot);
});
