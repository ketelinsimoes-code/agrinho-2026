// Interação dos Cards - Alerta dinâmico com informações extras
function mostrarDetalhes(tipoEnergia, mensagem) {
    alert(`💡 Curiosidade sobre Energia ${tipoEnergia}:\n\n${mensagem}`);
}

// Manipulação do Formulário
document.getElementById('form-contato').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o recarregamento da página (Padrão SPA)

    // Capturando os dados digitados
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;

    // Elemento da mensagem de sucesso
    const msgDiv = document.getElementById('form-mensagem');

    // Manipulando o DOM para exibir sucesso
    msgDiv.textContent = `Obrigado, ${nome}! Seus dados foram salvos. Entraremos em contato via: ${email}`;
    msgDiv.className = "hiddenMsg sucesso"; // Adiciona a classe de estilo

    // Limpa o formulário
    document.getElementById('form-contato').reset();
});