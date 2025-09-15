// Dados padrão
let dados = {
    sobre: "Olá! Sou o Bruno e estou aprendendo desenvolvimento web. Gosto de trabalhar com automação e dados.",
    email: "bruno.evangelista@email.com",
    telefone: "(11) 98765-4321",
    linkedin: "linkedin.com/in/brunoevangelista",
    habilidades: ["N8N", "GHL", "PowerBI", "Excel", "HTML (aprendendo)", "CSS (aprendendo)"],
    experiencias: [
        {titulo: "Analista de Dados", desc: "Trabalho com PowerBI e Excel para criar relatórios e dashboards"},
        {titulo: "Automação com N8N", desc: "Criação de fluxos automatizados para otimizar processos"}
    ],
    projetos: [
        {titulo: "Dashboard de Vendas", desc: "Dashboard criado no PowerBI para acompanhar vendas mensais"},
        {titulo: "Automação de E-mails", desc: "Fluxo no N8N para envio automatico de e-mails"}
    ]
};

// Carregar dados salvos ou usar padrão
function carregarDados() {
    let dadosSalvos = localStorage.getItem('portfolioDados');
    if (dadosSalvos) {
        dados = JSON.parse(dadosSalvos);
    }
    atualizarPagina();
}

// Salvar dados no localStorage
function salvarDados() {
    localStorage.setItem('portfolioDados', JSON.stringify(dados));
}

// Atualizar a página principal com os dados
function atualizarPagina() {
    if (document.getElementById('sobre')) {
        document.getElementById('sobre').textContent = dados.sobre;
        document.getElementById('email').textContent = dados.email;
        document.getElementById('telefone').textContent = dados.telefone;
        document.getElementById('linkedin').textContent = dados.linkedin;
        
        // Atualizar habilidades
        let listaHabilidades = document.getElementById('habilidades');
        listaHabilidades.innerHTML = '';
        dados.habilidades.forEach(function(habilidade) {
            let li = document.createElement('li');
            li.textContent = habilidade;
            listaHabilidades.appendChild(li);
        });
        
        // Atualizar experiências
        let divExperiencias = document.getElementById('experiencias');
        divExperiencias.innerHTML = '';
        dados.experiencias.forEach(function(exp) {
            let h3 = document.createElement('h3');
            h3.textContent = exp.titulo;
            let p = document.createElement('p');
            p.textContent = exp.desc;
            divExperiencias.appendChild(h3);
            divExperiencias.appendChild(p);
        });
        
        // Atualizar projetos
        let divProjetos = document.getElementById('projetos');
        divProjetos.innerHTML = '';
        dados.projetos.forEach(function(proj) {
            let h3 = document.createElement('h3');
            h3.textContent = proj.titulo;
            let p = document.createElement('p');
            p.textContent = proj.desc;
            divProjetos.appendChild(h3);
            divProjetos.appendChild(p);
        });
    }
}

// Função de login
function fazerLogin() {
    let usuario = document.getElementById('usuario').value;
    let senha = document.getElementById('senha').value;
    
    if (usuario === 'admin' && senha === '1234') {
        document.getElementById('login').style.display = 'none';
        document.getElementById('painel').style.display = 'block';
        carregarDadosAdmin();
    } else {
        document.getElementById('erro').style.display = 'block';
    }
}

// Função de logout
function sair() {
    document.getElementById('login').style.display = 'block';
    document.getElementById('painel').style.display = 'none';
    document.getElementById('usuario').value = '';
    document.getElementById('senha').value = '';
    document.getElementById('erro').style.display = 'none';
}

// Carregar dados no painel admin
function carregarDadosAdmin() {
    document.getElementById('editSobre').value = dados.sobre;
    document.getElementById('editEmail').value = dados.email;
    document.getElementById('editTelefone').value = dados.telefone;
    document.getElementById('editLinkedin').value = dados.linkedin;
}

// Salvar sobre
function salvarSobre() {
    dados.sobre = document.getElementById('editSobre').value;
    salvarDados();
    alert('Sobre salvo!');
}

// Salvar contatos
function salvarContatos() {
    dados.email = document.getElementById('editEmail').value;
    dados.telefone = document.getElementById('editTelefone').value;
    dados.linkedin = document.getElementById('editLinkedin').value;
    salvarDados();
    alert('Contatos salvos!');
}

// Adicionar habilidade
function adicionarHabilidade() {
    let novaHabilidade = document.getElementById('novaHabilidade').value;
    if (novaHabilidade) {
        dados.habilidades.push(novaHabilidade);
        salvarDados();
        document.getElementById('novaHabilidade').value = '';
        alert('Habilidade adicionada!');
    }
}

// Adicionar experiência
function adicionarExperiencia() {
    let titulo = document.getElementById('tituloExp').value;
    let desc = document.getElementById('descExp').value;
    if (titulo && desc) {
        dados.experiencias.push({titulo: titulo, desc: desc});
        salvarDados();
        document.getElementById('tituloExp').value = '';
        document.getElementById('descExp').value = '';
        alert('Experiência adicionada!');
    }
}

// Adicionar projeto
function adicionarProjeto() {
    let titulo = document.getElementById('tituloProj').value;
    let desc = document.getElementById('descProj').value;
    if (titulo && desc) {
        dados.projetos.push({titulo: titulo, desc: desc});
        salvarDados();
        document.getElementById('tituloProj').value = '';
        document.getElementById('descProj').value = '';
        alert('Projeto adicionado!');
    }
}

// Carregar dados quando a página carrega
window.onload = function() {
    carregarDados();
};

