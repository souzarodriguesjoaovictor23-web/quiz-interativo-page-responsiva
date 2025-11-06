// --- 1. Base de Dados: Mínimo de 15 Questões ---
const questions = [
    {
        question: "Qual tag HTML é usada para criar um link de hipertexto?",
        options: ["<a>", "<link>", "<href>", "<nav>"],
        answer: "<a>"
    },
    {
        question: "Qual propriedade CSS é usada para alterar a cor de fundo de um elemento?",
        options: ["color", "font-color", "background-color", "bg-color"],
        answer: "background-color"
    },
    {
        question: "Qual função do JavaScript é usada para exibir dados no console do navegador?",
        options: ["alert()", "console.log()", "print()", "document.write()"],
        answer: "console.log()"
    },
    {
        question: "Qual seletor CSS tem a maior especificidade?",
        options: ["ID (#)", "Classe (.)", "Elemento (tag)", "Pseudo-classe"],
        answer: "ID (#)"
    },
    {
        question: "Como se declara uma variável que não pode ser reatribuída em JavaScript (ES6)?",
        options: ["var", "let", "const", "static"],
        answer: "const"
    },
    {
        question: "Em HTML, qual o elemento correto para uma lista não ordenada?",
        options: ["<ol>", "<li>", "<dl>", "<ul>"],
        answer: "<ul>"
    },
    {
        question: "Qual é o termo para a folha de estilos que se aplica a toda a página web?",
        options: ["Inline CSS", "Internal CSS", "External CSS", "Global CSS"],
        answer: "External CSS"
    },
    {
        question: "Qual operador JavaScript verifica apenas o valor, mas não o tipo de dados?",
        options: ["==", "===", "!=", "!=="],
        answer: "=="
    },
    {
        question: "Qual o atributo HTML usado para especificar um texto alternativo para uma imagem?",
        options: ["title", "src", "alt", "aria-label"],
        answer: "alt"
    },
    {
        question: "Qual unidade CSS é relativa ao tamanho da fonte do elemento raiz (`<html>`)?",
        options: ["em", "rem", "vh", "px"],
        answer: "rem"
    },
    {
        question: "Qual método transforma uma string JSON em um objeto JavaScript?",
        options: ["JSON.stringify()", "JSON.parse()", "Object.toJSON()", "JSON.toObject()"],
        answer: "JSON.parse()"
    },
    {
        question: "Qual propriedade CSS é usada para controlar o espaçamento externo de um elemento?",
        options: ["padding", "margin", "border", "spacing"],
        answer: "margin"
    },
    {
        question: "Qual a maneira correta de escrever um 'if' que verifica se 'x' é maior que 'y'?",
        options: ["if x > y", "if (x > y)", "if x is greater than y", "if {x > y}"],
        answer: "if (x > y)"
    },
    {
        question: "Em HTML5, qual elemento é usado para agrupar conteúdo de introdução ou links de navegação?",
        options: ["<footer>", "<article>", "<header>", "<section>"],
        answer: "<header>"
    },
    {
        question: "Para que serve a palavra-chave 'return' em uma função JavaScript?",
        options: ["Para parar a execução da função e retornar um valor", "Para imprimir um valor", "Para declarar uma variável", "Para iniciar um loop"],
        answer: "Para parar a execução da função e retornar um valor"
    },
    {
        question: "Qual método de array JavaScript remove o último elemento do array?",
        options: ["shift()", "push()", "pop()", "slice()"],
        answer: "pop()"
    }
];

// --- 2. Variáveis de Estado Global ---
let currentQuestionIndex = 0;
let correctCount = 0;
let userSelectedAnswer = null;
let userName = '';

// --- 3. Referências aos Elementos do DOM ---
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const usernameInput = document.getElementById('username');
const startBtn = document.getElementById('start-btn');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

// --- 4. Funções de Lógica do Quiz ---

/**
 * Habilita/Desabilita o botão Iniciar com base no preenchimento do nome.
 */
function handleNameInput() {
    userName = usernameInput.value.trim();
    startBtn.disabled = userName.length === 0;
}

/**
 * Inicia o Quiz, trocando as telas.
 */
function startQuiz() {
    // 1. Armazena o nome e limpa os contadores
    userName = usernameInput.value.trim();
    currentQuestionIndex = 0;
    correctCount = 0;

    // 2. Troca de tela
    startScreen.classList.add('hidden');
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    quizScreen.classList.remove('hidden');

    // 3. Exibe a primeira questão
    loadQuestion();
}

/**
 * Carrega e exibe a questão atual.
 */
function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }

    const currentQuestion = questions[currentQuestionIndex];
    userSelectedAnswer = null; // Reseta a seleção
    nextBtn.disabled = true; // Desabilita o botão de próxima

    // Atualiza o contador de questões
    questionCounter.textContent = `Questão ${currentQuestionIndex + 1} de ${questions.length}`;

    // Atualiza o texto da questão
    questionText.textContent = currentQuestion.question;

    // Limpa e cria os botões de opção
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-button');
        button.addEventListener('click', () => selectAnswer(button, option));
        optionsContainer.appendChild(button);
    });
}

/**
 * Lógica de seleção de resposta.
 * @param {HTMLElement} button - O botão da opção clicada.
 * @param {string} selectedOption - O texto da opção selecionada.
 */
function selectAnswer(button, selectedOption) {
    if (userSelectedAnswer !== null) return; // Impede múltiplas seleções

    userSelectedAnswer = selectedOption;
    nextBtn.disabled = false;

    // Remove a classe 'selected' de todos os botões e adiciona ao clicado
    document.querySelectorAll('.option-button').forEach(btn => {
        btn.classList.remove('selected');
    });
    button.classList.add('selected');

    // Lógica de feedback imediato e correção (para este exemplo, a correção fica no 'next')
    // Se você quisesse a correção imediata, a lógica de 'checkAnswer' entraria aqui.
}

/**
 * Avança para a próxima questão.
 */
function nextQuestion() {
    if (userSelectedAnswer === null) return; // Não avança sem seleção

    // 1. Verifica e corrige a resposta
    checkAnswer(userSelectedAnswer);
    
    // 2. Trava os botões de opção para feedback visual (opcional)
    document.querySelectorAll('.option-button').forEach(btn => {
        btn.disabled = true;
    });

    // 3. Aguarda um breve momento (para o usuário ver a resposta) antes de carregar a próxima
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 500); // 500ms de atraso
}

/**
 * Checa a resposta e atualiza a contagem de acertos.
 * @param {string} selectedOption - A opção escolhida pelo usuário.
 */
function checkAnswer(selectedOption) {
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.answer;
    
    if (isCorrect) {
        correctCount++;
    }

    // Feedback visual (aplica classes de cor)
    document.querySelectorAll('.option-button').forEach(btn => {
        btn.disabled = true; // Desabilita todos
        if (btn.textContent === currentQuestion.answer) {
            btn.classList.add('correct'); // Marca a correta
        } else if (btn.textContent === selectedOption) {
            btn.classList.add('incorrect'); // Marca a errada (se for o caso)
        }
    });
}

/**
 * Calcula e exibe a tela final de resultados.
 */
function showResults() {
    // 1. Cálculos de Desempenho
    const totalQuestions = questions.length;
    const incorrectCount = totalQuestions - correctCount;
    const percentage = (correctCount / totalQuestions) * 100;

    // 2. Troca de Tela
    quizScreen.classList.add('hidden');
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    resultScreen.classList.remove('hidden');

    // 3. Exibe os resultados no DOM
    document.getElementById('result-username').textContent = userName;
    document.getElementById('correct-answers').textContent = correctCount;
    document.getElementById('incorrect-answers').textContent = incorrectCount;
    document.getElementById('percentage').textContent = `${percentage.toFixed(1)}%`;

    // 4. Mensagem de Desempenho
    let message = "";
    if (percentage >= 80) {
        message = "Excelente! Você demonstrou um conhecimento sólido.";
        document.getElementById('performance-message-area').style.backgroundColor = 'var(--success-color)';
        document.getElementById('performance-message-area').style.color = 'var(--text-light)';
    } else if (percentage >= 50) {
        message = "Bom desempenho! Um bom começo, continue estudando.";
        document.getElementById('performance-message-area').style.backgroundColor = '#fff3cd'; // Cor padrão de 'Bom'
        document.getElementById('performance-message-area').style.color = 'var(--text-dark)';
    } else {
        message = "Precisa melhorar. Revise o material e tente novamente!";
        document.getElementById('performance-message-area').style.backgroundColor = 'var(--error-color)';
        document.getElementById('performance-message-area').style.color = 'var(--text-light)';
    }
    document.getElementById('performance-message').textContent = message;

    // 5. Gera o Gráfico
    renderChart(correctCount, incorrectCount);
}

/**
 * Cria/Atualiza o gráfico de pizza usando Chart.js.
 * @param {number} acertos - Número de acertos.
 * @param {number} erros - Número de erros.
 */
function renderChart(acertos, erros) {
    const ctx = document.getElementById('performanceChart').getContext('2d');
    
    // Destrói a instância anterior do gráfico (se existir) para evitar duplicação
    if (window.quizChart) {
        window.quizChart.destroy();
    }

    window.quizChart = new Chart(ctx, {
        type: 'pie', // Gráfico de Pizza
        data: {
            labels: ['Acertos', 'Erros'],
            datasets: [{
                data: [acertos, erros],
                backgroundColor: [
                    '#28a745', // Cor de Sucesso (verde)
                    '#dc3545'  // Cor de Erro (vermelho)
                ],
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: false,
                    text: 'Proporção de Acertos e Erros'
                }
            }
        }
    });
}

/**
 * Reseta o quiz para a tela inicial.
 */
function restartQuiz() {
    // 1. Limpa o input de nome (opcional)
    usernameInput.value = '';
    handleNameInput();
    
    // 2. Reseta o estado global
    currentQuestionIndex = 0;
    correctCount = 0;
    userSelectedAnswer = null;

    // 3. Troca de tela
    resultScreen.classList.add('hidden');
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
    startScreen.classList.remove('hidden');

    // 4. Destrói o gráfico (opcional, para liberar memória)
    if (window.quizChart) {
        window.quizChart.destroy();
    }
}

// --- 5. Listeners de Eventos ---
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa a verificação do nome
    handleNameInput(); 
});

usernameInput.addEventListener('input', handleNameInput);
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// Listener principal para o contêiner de opções (usa delegação de eventos para botões)
optionsContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('option-button') && userSelectedAnswer === null) {
        selectAnswer(event.target, event.target.textContent);
    }
});