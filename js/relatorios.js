/**
 * Array com os códigos de iframe fornecidos
 */
const charts = [
    '<iframe width="414" height="371" seamless frameborder="0" scrolling="no" src="https://docs.google.com/spreadsheets/d/e/2PACX-1vTIVcI_g1MLY-O6ycY8muPfddKKoR0dhaDNfYBhIyVlTgs2zz9uFoGAxAhkggUyge4Z3TQrL9objQFx/pubchart?oid=1596178456&format=interactive"></iframe>',
    
    '<iframe width="626" height="371" seamless frameborder="0" scrolling="no" src="https://docs.google.com/spreadsheets/d/e/2PACX-1vTIVcI_g1MLY-O6ycY8muPfddKKoR0dhaDNfYBhIyVlTgs2zz9uFoGAxAhkggUyge4Z3TQrL9objQFx/pubchart?oid=189631994&format=interactive"></iframe>',
    
    '<iframe width="1053" height="341" seamless frameborder="0" scrolling="no" src="https://docs.google.com/spreadsheets/d/e/2PACX-1vTIVcI_g1MLY-O6ycY8muPfddKKoR0dhaDNfYBhIyVlTgs2zz9uFoGAxAhkggUyge4Z3TQrL9objQFx/pubchart?oid=1595047448&format=interactive"></iframe>',
    
    '<iframe width="1053" height="341" seamless frameborder="0" scrolling="no" src="https://docs.google.com/spreadsheets/d/e/2PACX-1vTIVcI_g1MLY-O6ycY8muPfddKKoR0dhaDNfYBhIyVlTgs2zz9uFoGAxAhkggUyge4Z3TQrL9objQFx/pubchart?oid=1590676429&format=interactive"></iframe>',
    
    '<iframe width="1053" height="371" seamless frameborder="0" scrolling="no" src="https://docs.google.com/spreadsheets/d/e/2PACX-1vTIVcI_g1MLY-O6ycY8muPfddKKoR0dhaDNfYBhIyVlTgs2zz9uFoGAxAhkggUyge4Z3TQrL9objQFx/pubchart?oid=1562946231&format=interactive"></iframe>'
];

/**
 * Função para trocar o gráfico
 * @param {number} index - O índice do gráfico no array
 */
function showChart(index) {
    const container = document.getElementById('chart-container');
    const buttons = document.querySelectorAll('.btn-chart');

    // 1. Remove animação para reiniciar
    container.classList.remove('fade');
    
    // Pequeno delay para reiniciar a animação CSS (trigger reflow)
    void container.offsetWidth;

    // 2. Troca o conteúdo do iframe
    container.innerHTML = charts[index];
    
    // 3. Adiciona animação de volta
    container.classList.add('fade');

    // 4. Atualiza estado visual dos botões
    buttons.forEach(btn => btn.classList.remove('active'));
    buttons[index].classList.add('active');
}

// Inicializa o primeiro gráfico ao carregar a página
window.onload = () => {
    showChart(0);
};