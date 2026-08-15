# Lista de Tarefas - To Do List
O projeto tem como objetivo criar uma lista de tarefas (to-do list) que pode ser alimentada dinamicamente e fica armazenada locamente utilizando o recurso localStorage do JavaScript  
Abaixo, seguem os recursos utilizados:

## HTML (Estrutura e Semântica)

* **Estrutura Padrão:** Uso correto das tags globais (`<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`).
* **Metadados:** Configuração de codificação de caracteres (`charset="UTF-8"`) e responsividade (`viewport`).
* **Vínculos Externos (Links):** * Chamada de folhas de estilo locais e de terceiros (CDN do *Phosphor Icons*).
* Inclusão de script JS no `<head>` usando o atributo **`defer`** (garante a execução do script após a renderização do HTML).


* **Tags Semânticas:** Uso de `<main>` (conteúdo principal), `<header>` (cabeçalho do app) e `<ul>` (lista não ordenada para as tarefas).
* **Campos de Formulário e Elementos Interativos:**
* Tag `<form>` para encapsular o campo de entrada e capturar o evento de envio.
* `<input type="text">` com atributos modernos: `required`, `placeholder` e `autocomplete="off"`.
* `<input type="checkbox">` utilizado estrategicamente tanto para a alternância de temas quanto para a marcação de conclusão da tarefa.
* `<button type="submit">` para disparar o formulário.


* **Acessibilidade (A11y):** Uso do atributo **`aria-label="Adicionar tarefa"`** no botão de envio para garantir que leitores de tela compreendam a ação, já que o botão contém apenas um ícone visual.

---

## CSS (Estilização e Layout)

* **Reset Global:** Uso do seletor universal (`*`) aplicando `box-sizing: border-box`, além de zerar margens e espaçamentos padrão.
* **Design Tokens / Variáveis CSS:** Uso de `:root` e classes dinâmicas para declarar variáveis (`--bg-color`, `--text-color`, etc.), facilitando a manutenção e a troca de temas.
* **Nesting (Aninhamento Nativo):** Excelente uso do novo recurso de aninhamento nativo do CSS (ex: `.app-container { .app-header { .info { ... } } }`), deixando o arquivo modular sem precisar de pré-processadores como Sass.
* **Layout Moderno (Flexbox):**
* Uso extensivo de `display: flex` para alinhamentos verticais e horizontais.
* Propriedades de distribuição como `justify-content: space-between` e `align-items: center`.
* Uso de `flex-direction: column` para empilhar elementos (como na lista de itens).
* Uso da propriedade **`gap`** para controle preciso de espaçamento entre itens flexíveis.
* Uso de `flex-grow: 1` para fazer os inputs ocuparem o espaço restante disponível.


* **Unidades de Medida Dinâmicas:** Uso de **`100dvh`** (Dynamic Viewport Height) no corpo da página para garantir o preenchimento perfeito da tela em navegadores mobile, além de `rem` para manter a proporção de fontes e paddings.
* **Customização de Elementos de Interface (UI Overhaul):**
* Uso de `appearance: none` para resetar e reconstruir visualmente os checkboxes do zero (criando o switch de tema e as bolinhas de check).
* Uso de pseudo-elementos (`::after`) para criar a bolinha interna do switch de tema e renderizar o ícone de check via código unicode da fonte (`content: "\e182"`).


* **Pseudo-classes de Estado:** Uso de `:focus`, `:hover` e `:checked` para interatividade visual.
* **Estilização Avançada de Scrollbar:** Uso dos seletores de engine Webkit (`::-webkit-scrollbar`, `::-webkit-scrollbar-thumb`) para personalizar a barra de rolagem da lista.

---

## JavaScript (Lógica e Manipulação)

* **Declaração de Variáveis:** Uso correto e seguro de `const` para seletores estáveis e `let` para arrays mutáveis (`tarefas`).
* **Manipulação do DOM:**
* Captura de elementos via `document.getElementById` e `document.querySelector`.
* Criação dinâmica de elementos em memória com `document.createElement`.
* Injeção de conteúdo usando `textContent` (segurança contra XSS) e `innerHTML` (para os ícones).
* Manipulação de árvore com `appendChild` e controle de classes via `classList.add`, `classList.remove` e `classList.toggle`.


* **Escuta de Eventos (Event Listeners):**
* `submit` no formulário interceptando o envio com `event.preventDefault()`.
* `change` para monitorar a marcação dos checkboxes.
* `click` para disparar ações nos botões de exclusão e alternância de tema.


* **Manipulação de Arrays (Métodos Avançados):**
* **`forEach`:** Para iterar sobre a lista de tarefas e renderizá-las uma a uma na tela.
* **`filter`:** Abordagem funcional e imutável para remover uma tarefa do array gerando um novo array atualizado.
* **`push`:** Para adicionar novos objetos de tarefas à coleção.


* **Persistência de Dados (Web Storage):** Uso de **`localStorage`** (`getItem` e `setItem`) para salvar e carregar os dados de tarefas e a preferência de tema do usuário de forma persistente.
* **Tratamento de Dados de Texto e Tempo:**
* Uso de `trim()` para higienizar strings, evitando que o usuário adicione tarefas compostas apenas por espaços em branco.
* Uso de `Date.now()` como gerador de IDs únicos baseado no timestamp atual.


* **Internacionalização (i18n):** Uso do método **`toLocaleDateString('pt-BR', ...)`** configurado com um objeto de opções para exibir a data atual por extenso de forma elegante.
* **Funções de Seta (Arrow Functions):** Uso generalizado de callbacks modernos em loops e ouvintes de eventos (`() => { ... }`).
* **API do Navegador Avançada (ResizeObserver):** Uso sofisticado da API **`ResizeObserver`** para monitorar dinamicamente o redimensionamento da lista e adicionar uma classe de ajuste fino para a barra de rolagem quando necessário.