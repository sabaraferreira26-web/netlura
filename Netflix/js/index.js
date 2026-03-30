// Função para alternar tema
function toggleTheme() {
    const body = document.body;
    const button = document.getElementById('theme-toggle');

    // Alterna a classe 'light' no body
    body.classList.toggle('light');

    // Atualiza o texto/ícone do botão
    if (body.classList.contains('light')) {
        button.textContent = '☀️'; // Sol para tema claro
        localStorage.setItem('theme', 'light');
    } else {
        button.textContent = '🌙'; // Lua para tema escuro
        localStorage.setItem('theme', 'dark');
    }
}

// Carrega o tema salvo no localStorage
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const body = document.body;
    const button = document.getElementById('theme-toggle');

    if (savedTheme === 'light') {
        body.classList.add('light');
        button.textContent = '☀️';
    } else {
        button.textContent = '🌙';
    }
}

// Salva perfil ativo no localStorage e mantém imagem acessível em catalogo.html
function saveActiveProfile(event) {
    const anchor = event.currentTarget;
    const profile = anchor.closest('.profile');
    if (!profile) return;

    const img = profile.querySelector('img');
    const caption = profile.querySelector('figcaption');
    const profileName = caption ? caption.textContent.trim() : '';

    if (!img || !profileName) return;

    // img.src devolve URL absoluta, o que facilita carregar em outras páginas.
    localStorage.setItem('perfilAtivoNome', profileName);
    localStorage.setItem('perfilAtivoImagem', img.src);
}

// vincula o evento de seleção de perfil
const profileLinks = document.querySelectorAll('.profiles-list .profile a');
profileLinks.forEach((link) => link.addEventListener('click', saveActiveProfile));

// Adiciona evento ao botão
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

// Carrega o tema ao carregar a página
document.addEventListener('DOMContentLoaded', loadTheme);