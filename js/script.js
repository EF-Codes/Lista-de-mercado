// Lista de compras
const form = document.getElementById('toDoForm');
const input = document.getElementById('toDoInput');
const quantityInput = document.getElementById('quantityInput');
const priceInput = document.getElementById('priceInput');
const list = document.getElementById('toDoList');
const counter = document.getElementById('task-counter');
const totalCounter = document.getElementById('total-counter');
const suggestionsContainer = document.getElementById('suggestions-container');

let tarefas = [];
let itensSugestao = [];
let selectedSuggestionIndex = -1;
let currentSuggestions = [];

// Carrega dados do LocalStorage
function carregarDados() {
    // Carrega tarefas
    const dadosTarefas = localStorage.getItem('tarefas');
    if (dadosTarefas) {
        try {
            tarefas = JSON.parse(dadosTarefas);
        } catch (e) {
            tarefas = [];
        }
    }

    // Carrega sugestões
    const dadosSugestoes = localStorage.getItem('itensSugestao');
    if (dadosSugestoes) {
        try {
            itensSugestao = JSON.parse(dadosSugestoes);
            // Verifica se as sugestões estão corretas
            if (!Array.isArray(itensSugestao) || itensSugestao.length === 0) {
                throw new Error('Dados inválidos');
            }
        } catch (e) {
            // Se os dados estiverem corrompidos, recria a lista
            itensSugestao = [
                'Arroz Camil 1kg',
                'Arroz Camil 2kg',
                'Feijão Kicaldo 1kg',
                'Macarrão Adria Parafuso',
                'Açúcar União 1kg',
                'Café Melitta 500g',
                'Leite Longa Vida 1l',
                'Pão de Forma Kim',
                'Manteiga Aviação 200g',
                'Manteiga Aviação 500g',
                'Ovos 20un',
                'Ovos 30un',
                'Linguça Calabresa Pamplona',
                'Bombril',
                'Detergente Ype 500ml',
                'Detergente Limpol 500ml',
                'Sabão Liquido Brilhante 3l',
                'Sabão Liquido Brilhante 5l',
                'Amaciante Mon Bijou 1.7l',
                'Amaciante Mon Bijou 5l',
                'Papel higiênico Neve 4un',
                'Papel higiênico Neve 12un',
                'Papel higiênico Neve 16un',
                'Papel higiênico Neve 24un',
                'Sabonete Protex',
                'Creme dental Colgate',
                'Creme dental CloseUp',
                'Sucrilhos 1.5kg',
            ];
            localStorage.setItem('itensSugestao', JSON.stringify(itensSugestao));
        }
    } else {
        // Itens iniciais para sugestão
        itensSugestao = [
            'Arroz Camil 1kg',
            'Arroz Camil 2kg',
            'Feijão Kicaldo 1kg',
            'Macarrão Adria Parafuso',
            'Açúcar União 1kg',
            'Café Melitta 500g',
            'Leite Longa Vida 1l',
            'Pão de Forma Kim',
            'Manteiga Aviação 200g',
            'Manteiga Aviação 500g',
            'Ovos 20un',
            'Ovos 30un',
            'Linguça Calabresa Pamplona',
            'Bombril',
            'Detergente Ype 500ml',
            'Detergente Limpol 500ml',
            'Sabão Liquido Brilhante 3l',
            'Sabão Liquido Brilhante 5l',
            'Amaciante Mon Bijou 1.7l',
            'Amaciante Mon Bijou 5l',
            'Papel higiênico Neve 4un',
            'Papel higiênico Neve 12un',
            'Papel higiênico Neve 16un',
            'Papel higiênico Neve 24un',
            'Sabonete Protex',
            'Creme dental Colgate',
            'Creme dental CloseUp',
            'Sucrilhos 1.5kg',
        ];
        localStorage.setItem('itensSugestao', JSON.stringify(itensSugestao));
    }

    renderizarTarefas();
}

// Salva dados no LocalStorage
function salvarDados() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
    localStorage.setItem('itensSugestao', JSON.stringify(itensSugestao));
}

// Atualiza contador e total
function atualizarContadores() {
    counter.textContent = tarefas.length;

    const total = tarefas
        .filter(tarefa => tarefa.concluida)
        .reduce((acc, tarefa) => acc + (tarefa.preco * tarefa.quantidade), 0);

    totalCounter.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

    // Muda a cor do total baseado no valor
    if (total > 0) {
        totalCounter.style.backgroundColor = 'var(--success)';
    } else {
        totalCounter.style.backgroundColor = 'var(--primary)';
    }
}

// Função de busca com highlight
function showSuggestions(query) {
    if (!query || query.trim() === '') {
        suggestionsContainer.classList.remove('active');
        input.classList.remove('focused');
        return;
    }

    const queryLower = query.toLowerCase().trim();
    const filtered = itensSugestao
        .filter(item => item.toLowerCase().includes(queryLower))
        .slice(0, 10); // Limita a 10 sugestões

    currentSuggestions = filtered;

    if (filtered.length === 0) {
        suggestionsContainer.classList.remove('active');
        input.classList.remove('focused');
        return;
    }

    // Renderiza sugestões com highlight
    suggestionsContainer.innerHTML = '';
    filtered.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        if (index === selectedSuggestionIndex) {
            div.classList.add('selected');
        }

        // Destaca a parte que corresponde à busca
        const itemLower = item.toLowerCase();
        const startIndex = itemLower.indexOf(queryLower);
        const endIndex = startIndex + queryLower.length;

        if (startIndex !== -1) {
            const before = item.substring(0, startIndex);
            const highlight = item.substring(startIndex, endIndex);
            const after = item.substring(endIndex);

            div.innerHTML = `
                <span>${before}</span>
                <span class="highlight">${highlight}</span>
                <span>${after}</span>
                <span class="suggestion-detail">${item.includes(' ') ? '📦' : '🏷️'}</span>
            `;
        } else {
            div.textContent = item;
        }

        div.addEventListener('click', () => {
            selectSuggestion(item);
        });

        div.addEventListener('mouseenter', () => {
            selectedSuggestionIndex = index;
            updateSuggestionSelection();
        });

        suggestionsContainer.appendChild(div);
    });

    suggestionsContainer.classList.add('active');
    input.classList.add('focused');
}

// Atualiza a seleção visual das sugestões
function updateSuggestionSelection() {
    const items = suggestionsContainer.querySelectorAll('.suggestion-item');
    items.forEach((item, index) => {
        if (index === selectedSuggestionIndex) {
            item.classList.add('selected');
        } else {
            item.classList.remove('selected');
        }
    });

    // Scroll para o item selecionado
    if (selectedSuggestionIndex >= 0) {
        const selectedItem = items[selectedSuggestionIndex];
        if (selectedItem) {
            selectedItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
    }
}

// Seleciona uma sugestão
function selectSuggestion(item) {
    input.value = item;
    suggestionsContainer.classList.remove('active');
    input.classList.remove('focused');
    selectedSuggestionIndex = -1;
    currentSuggestions = [];
    input.focus();
    // Move o cursor para o final do texto
    input.setSelectionRange(item.length, item.length);
}

// Evento de input para o omnibox
input.addEventListener('input', function () {
    const value = this.value;
    // Limpa erro se houver
    if (this.style.borderColor === 'var(--secondary)') {
        this.style.borderColor = 'transparent';
    }

    // Mostra sugestões
    showSuggestions(value);

    // Se o usuário está digitando, reseta a seleção
    selectedSuggestionIndex = -1;
});

// Eventos de teclado para navegação
input.addEventListener('keydown', function (e) {
    const suggestions = suggestionsContainer.querySelectorAll('.suggestion-item');

    if (suggestions.length === 0) return;

    switch (e.key) {
        case 'ArrowDown':
            e.preventDefault();
            selectedSuggestionIndex = Math.min(selectedSuggestionIndex + 1, suggestions.length - 1);
            updateSuggestionSelection();
            break;

        case 'ArrowUp':
            e.preventDefault();
            selectedSuggestionIndex = Math.max(selectedSuggestionIndex - 1, -1);
            updateSuggestionSelection();
            break;

        case 'Enter':
            if (selectedSuggestionIndex >= 0 && selectedSuggestionIndex < suggestions.length) {
                e.preventDefault();
                const selectedItem = currentSuggestions[selectedSuggestionIndex];
                if (selectedItem) {
                    selectSuggestion(selectedItem);
                    // Dispara o submit se o usuário quiser adicionar com Enter
                    if (!e.shiftKey) {
                        // Pequeno delay para permitir o preenchimento
                        setTimeout(() => {
                            form.dispatchEvent(new Event('submit'));
                        }, 100);
                    }
                }
            }
            break;

        case 'Escape':
            e.preventDefault();
            suggestionsContainer.classList.remove('active');
            input.classList.remove('focused');
            selectedSuggestionIndex = -1;
            break;

        case 'Tab':
            // Fecha as sugestões ao tabular
            suggestionsContainer.classList.remove('active');
            input.classList.remove('focused');
            selectedSuggestionIndex = -1;
            break;
    }
});

// Fecha sugestões ao clicar fora
document.addEventListener('click', function (e) {
    if (!e.target.closest('.input-group')) {
        suggestionsContainer.classList.remove('active');
        input.classList.remove('focused');
    }
});

// Renderiza lista
function renderizarTarefas() {
    list.innerHTML = '';

    if (tarefas.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.style.cssText = `
            list-style: none;
            color: var(--disabled-text);
            text-align: center;
            padding: 2rem 0;
            font-style: italic;
        `;
        emptyMessage.textContent = 'Nenhum item na lista';
        list.appendChild(emptyMessage);
        atualizarContadores();
        checkScroll();
        return;
    }

    tarefas.forEach((tarefa) => {
        const li = document.createElement('li');
        li.classList.add('toDoItem');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tarefa.concluida;

        const label = document.createElement('label');

        const nameSpan = document.createElement('span');
        nameSpan.className = 'item-name';
        nameSpan.textContent = tarefa.texto;

        const detailsSpan = document.createElement('span');
        detailsSpan.className = 'item-details';
        detailsSpan.innerHTML = `
            <span>Qtd: ${tarefa.quantidade}</span>
            <span class="item-price">R$ ${tarefa.preco.toFixed(2).replace('.', ',')}</span>
            <span>Total: R$ ${(tarefa.preco * tarefa.quantidade).toFixed(2).replace('.', ',')}</span>
        `;

        label.appendChild(nameSpan);
        label.appendChild(detailsSpan);

        const button = document.createElement('button');
        button.type = 'button';
        button.innerHTML = '<i class="ph ph-trash"></i>';

        // Marcar como concluída
        checkbox.addEventListener('change', () => {
            tarefa.concluida = checkbox.checked;
            salvarDados();
            atualizarContadores();
        });

        // Excluir tarefa
        button.addEventListener('click', () => {
            tarefas = tarefas.filter(item => item.id !== tarefa.id);
            salvarDados();
            renderizarTarefas();
        });

        li.appendChild(checkbox);
        li.appendChild(label);
        li.appendChild(button);

        list.appendChild(li);
    });

    atualizarContadores();
    checkScroll();
}

// Adicionar tarefa
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const texto = input.value.trim();
    const quantidade = parseInt(quantityInput.value) || 1;
    const preco = parseFloat(priceInput.value) || 0;

    if (!texto) {
        input.focus();
        // Adiciona um pequeno shake para indicar erro
        input.style.borderColor = 'var(--secondary)';
        setTimeout(() => {
            input.style.borderColor = 'transparent';
        }, 500);
        return;
    }

    // Adiciona à lista de sugestões se não existir (case insensitive)
    const textoNormalizado = texto.toLowerCase();
    const existe = itensSugestao.some(item => item.toLowerCase() === textoNormalizado);

    if (!existe) {
        itensSugestao.push(texto);
        itensSugestao.sort((a, b) => a.localeCompare(b, 'pt-BR'));
        localStorage.setItem('itensSugestao', JSON.stringify(itensSugestao));
    }

    tarefas.push({
        id: Date.now(),
        texto: texto,
        quantidade: quantidade,
        preco: preco,
        concluida: false
    });

    salvarDados();
    renderizarTarefas();

    input.value = '';
    quantityInput.value = '1';
    priceInput.value = '';
    input.focus();

    // Fecha sugestões
    suggestionsContainer.classList.remove('active');
    input.classList.remove('focused');
});

// Exibe a data atual
function atualizarData() {
    const elemento = document.getElementById('current-date');

    const data = new Date();

    elemento.textContent = data.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

// Ajuste do Tema Claro/Escuro
const mode = document.querySelector('#mode')

const temaSalvo = localStorage.getItem('tema')

if (temaSalvo === 'light') {
    document.body.classList.add('light')
    mode.checked = true
}
mode.addEventListener('click', () => {
    document.body.classList.toggle('light')
    if (document.body.classList.contains('light')) {
        localStorage.setItem('tema', 'light')
    } else {
        localStorage.setItem('tema', 'dark')
    }
})

// Ajuste da barra de rolagem
const checkScroll = () => {
    if (list) {
        const hasScroll = list.scrollHeight > list.clientHeight
        if (hasScroll) {
            list.classList.add('scroll')
        } else {
            list.classList.remove('scroll')
        }
    }
}

// Botão para limpar localStorage
const clearStorageBtn = document.getElementById('clearStorageBtn');

clearStorageBtn.addEventListener('click', () => {
    if (confirm('Tem certeza que deseja limpar todos os dados? Isso inclui lista de compras e sugestões.')) {
        // Limpa tudo
        localStorage.clear();

        // Recarrega os dados iniciais
        itensSugestao = [
            'Coca Cola 2l',
            'Coca Cola 600ml',
            'Água de Côco Kero Coco 1l',
            'Cerveja Império 297ml',
            'Arroz Camil 1kg',
            'Arroz Camil 2kg',
            'Feijão Carioca Kicaldo 1kg',
            'Feijão Preto Kicaldo 1kg',
            'Macarrão Adria Parafuso',
            'Molho de Tomate',
            'Molho Inglês',
            'Mostarda Heinz',
            'Katchup Heinz',
            'Maionese Heinz',
            'Maionese Hellmanns',
            'Açúcar União 1kg',
            'Farinha de Trigo 1kg',
            'Café Melitta 500g',
            'Óleo de Soja Soya 1l',
            'Leite Longa Vida 1l',
            'Pão de Forma Kim',
            'Manteiga Aviação 200g',
            'Manteiga Aviação 500g',
            'Margarina Qualy 500g',
            'Ovos 20un',
            'Ovos 30un',
            'Linguiça Calabresa Pamplona',
            'Bacon',
            'Bacon de Pernil',
            'Hamburguer Maturata 180gr',
            'Hamburguer Friboi 90gr',
            'Hamburguer Friboi 56gr',
            'Frango Desfiado 2k',
            'Frango Desfiado 1.5k',
            'Sucrilhos 1.5kg',
            'Biscoito Tostines Côco',
            'Cookies Bauducco',
            'Wafer Bauducco',
            'Rosquinhas',
            'Chocolate Milka Barra',
            'Leite em Pó Ninho',
            'Nescau',
            'Barrinha de Cereal',
            'Chocolate em Pó Oetker',
            'Leite Condensado Moça lata 350gr',
            'Creme de Leite lata 350gr',
            'Creme de Leite Caixinha',
            'Filtro Café 103',
            'Papel Toalha com 3un',
            'Papel Toalha com 2un',
            'Sabonete Protex',
            'Creme Dental Colgate',
            'Creme Dental CloseUp',
            'Bombril',
            'Detergente Ype 500ml',
            'Detergente Limpol 500ml',
            'Sabão Liquido Brilhante 3l',
            'Sabão Liquido Brilhante 5l',
            'Amaciante Mon Bijou 1.7l',
            'Amaciante Mon Bijou 5l',
            'Papel higiênico Neve 4un',
            'Papel higiênico Neve 12un',
            'Papel higiênico Neve 16un',
            'Papel higiênico Neve 24un'
        ];
        tarefas = [];

        // Salva os dados iniciais
        localStorage.setItem('itensSugestao', JSON.stringify(itensSugestao));
        localStorage.setItem('tarefas', JSON.stringify(tarefas));

        // Recarrega a interface
        renderizarTarefas();
        // Fecha sugestões se estiver aberto
        suggestionsContainer.classList.remove('active');
        input.classList.remove('focused');

        alert('Dados limpos com sucesso!');
    }
});

// Inicialização
atualizarData();
carregarDados();

// Observador para scroll
if (list) {
    new ResizeObserver(checkScroll).observe(list);
}