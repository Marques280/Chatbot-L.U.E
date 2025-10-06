// Elementos do DOM
const chatBody = document.getElementById("chat-body");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");
const suggestionsContainer = document.getElementById("suggestions");
const apiStatus = document.getElementById("api-status");
const statusText = document.getElementById("status-text");

// Configuração da API
const API_CONFIG = {
    baseURL: 'http://localhost:11434/api',
    model: 'llama2',
    temperature: 0.7,
    max_tokens: 500,
    timeout: 10000
};

// Lista de temas com palavras-chave e respostas melhoradas
const topics = [
    {
        tags: ["lue", "aplicativo", "app", "plataforma", "o que é lue", "l.u.e", "l u e"],
        answer: "A L.U.E (Level Up Education) é um aplicativo educativo inovador para alunos do Fundamental 2 e Ensino Médio. Ela oferece:\n\n- Conteúdos multimídia (vídeos, áudios)\n- Jogos educativos alinhados com a BNCC\n- Ferramentas de colaboração entre alunos\n- Acompanhamento de desempenho personalizado\n\nTudo projetado para tornar o aprendizado mais dinâmico e eficaz."
    },
    {
        tags: ["objetivo", "propósito", "função", "para que serve", "finalidade", "razão"],
        answer: "O objetivo principal da L.U.E é transformar a experiência de estudo em algo mais:\n\n✅ Engajante: conteúdo em formatos variados\n✅ Acessível: adaptável a diferentes necessidades\n✅ Colaborativo: espaços para aprendizado em grupo\n✅ Mensurável: acompanhamento do progresso\n\nQueremos ajudar estudantes a aprenderem de forma mais significativa e menos estressante."
    },
    {
        tags: ["conteúdo", "matéria", "assunto", "tem", "o que ensina", "matérias", "disciplinas"],
        answer: "A L.U.E cobre todas as disciplinas do currículo escolar com:\n\n📚 Conteúdo organizado por série e bimestre\n🎥 Vídeos curtos e objetivos (3-7 minutos)\n🎧 Versões em áudio para estudo on-the-go\n🕹️ Jogos que reforçam o aprendizado\n\nAlém disso, oferecemos:\n- Resumos para revisão\n- Mapas mentais interativos\n- Banco de questões com feedback instantâneo\n- Flash cards"
    },
    {
        tags: ["jogo", "jogos", "diversão", "interativo", "gamificação", "game", "pontos"],
        answer: "Sim! A L.U.E possui um sistema completo de gamificação:\n\n🏆 Jogos educativos por disciplina\n🌟 Sistema de conquistas e recompensas\n📊 Ranking saudável (sem expor desempenhos individuais)\n\nOs jogos são desenvolvidos por nossa equipe com a ajuda de pedagogos para garantir que sejam divertidos E educativos, cobrindo desde Matemática até Literatura."
    },
    {
        tags: ["professor", "tirar dúvida", "ajuda", "pergunta", "dúvida", "tutor", "monitor"],
        answer: "O suporte educacional na L.U.E funciona assim:\n\n🕒 Agendamento de horários com professores para tirar dúvidas\n💬 Chatbot de dúvidas com resposta em até 24h\n👩‍🏫 Tutoriais passo-a-passo para exercícios difíceis\n\nOs professores podem:\n- Criar salas virtuais de estudo\n- Indicar conteúdos complementares\n- Acompanhar as dúvidas mais frequentes da turma"
    },
    {
        tags: ["neurodivergência", "tdah", "autismo", "dislexia", "inclusão", "deficiência", "adaptado", "acessibilidade"],
        answer: "A L.U.E foi projetada com princípios para Aprendizagem:\n\n🧠 Modos alternativos de consumo de conteúdo\n⏱️ Flexibilidade no tempo de resposta\n🎨 Personalização de interface (cores, fontes)\n🔊 Opções de áudio-descrição e legendas\n\nRecursos específicos:\n- Leitores de tela integrados\n- Ferramentas de organização para TDAH\n- Fontes OpenDyslexic para disléxicos\n- Navegação simplificada para TEA"
    },
    {
        tags: ["modelo", "negócio", "b2b", "b2b2c", "valor", "preço", "custo", "assinatura", "venda"],
        answer: "Nosso modelo de negócios é flexível:\n\n🏫 Para escolas:\n- Licença anual por aluno\n- Painel de acompanhamento para coordenadores\n- Integração com sistemas acadêmicos existentes\n\n👨‍👩‍👧‍👦 Para famílias:\n- Planos mensais ou semestrais\n\n💡 Também trabalhamos com:\n- Secretarias de Educação (implantações municipais)\n- Sistemas S (SESI, SENAI)\n- ONGs educacionais"
    },
    {
        tags: ["diferença", "redes sociais", "tiktok", "instagram", "comparação", "melhor", "pior", "versus"],
        answer: "Diferenciais da L.U.E frente às redes sociais tradicionais:\n\n🛡️ Ambiente seguro sem exposição excessiva\n📊 Métricas de aprendizado (não de engajamento vazio)\n\nComparação direta:\n• Algoritmo visa eficiência de aprendizado\n• Modo foco integrado\n• Colaboração com propósito educacional"
    },
    {
        tags: ["público", "quem usa", "alunos", "estudantes", "séries", "anos", "faixa etária", "ensino"],
        answer: "O público principal da L.U.E:\n\n🎯 Alunos do 6º ao 9º ano (Fundamental 2)\n🎯 Ensino Médio (1º ao 3º ano)\n\nTambém útil para:\n- Reforço escolar\n- Preparação para vestibulares\n- Desenvolvimento de habilidades específicas\n\nO sistema se adapta a diferentes níveis de maturidade e necessidades especiais."
    },
    {
        tags: ["usar", "como funciona", "acessar", "cadastrar", "começar", "iniciar", "login", "entrar"],
        answer: "Para começar a usar a L.U.E:\n\n1️⃣ Baixe o app na Play Store ou App Store\n2️⃣ Crie sua conta (escola ou particular)\n3️⃣ Personalize seu perfil (interesses, necessidades)\n4️⃣ Explore os conteúdos recomendados\n\nFuncionalidades principais:\n- Cronograma de estudos inteligente\n- Lembretes de tarefas e provas\n- Biblioteca de materiais salvos\n- Progresso por competências da BNCC\n\nDica: Complete seu cadastro para receber recomendações personalizadas!"
    },
    {
        tags: ["segurança", "privacidade", "dados", "lgpd", "proteção", "informação"],
        answer: "Na L.U.E, levamos segurança a sério:\n\n🔒 Criptografia de ponta a ponta\n👁️ Apenas dados essenciais coletados\n🚫 Nada de venda de dados para terceiros\n\nConformidades:\n- LGPD (Lei Geral de Proteção de Dados)\n- Marco Civil da Internet\n\nPais e escolas têm controle sobre quais dados são compartilhados e podem solicitar exclusão a qualquer momento."
    },
    {
        tags: ["offline", "sem internet", "download", "conectado"],
        answer: "Boas notícias! Muitas funcionalidades da L.U.E trabalham offline:\n\n📥 Faça download de vídeos e materiais\n📚 Acesse conteúdos baixados quando quiser\n📝 Responda exercícios sem conexão\n\nQuando você se reconectar:\n- Seu progresso é sincronizado automaticamente\n- Dúvidas são enviadas aos professores\n- Novos conteúdos são sugeridos\n\nRecomendamos fazer download em Wi-Fi antes de sair de casa!"
    },
    {
        tags: ["feedback", "avaliação", "nota", "desempenho", "progresso", "resultado"],
        answer: "O sistema de feedback da L.U.E inclui:\n\n📈 Relatórios semanais de desempenho\n🎯 Identificação de pontos fortes e fracos\n📊 Comparativo com a média da turma (opcional)\n\nPara cada atividade você recebe:\n- Explicação das respostas erradas\n- Sugestões de conteúdo para melhoria\n- Tempo gasto vs. tempo estimado\n\nProfessores e pais recebem relatórios consolidados mensalmente."
    },
    {
        tags: ["equipe", "criadores", "desenvolvedores", "quem fez", "fundadores", "time"],
        answer: "A L.U.E foi desenvolvida por:\n• Letícia Marques\n• Maria Lívia\n• Maria Eduarda\n• Lara Lins\n\nTime multidisciplinar com:\n- Pedagogos\n- Especialistas em UX\n- Desenvolvedores especializados\n\nParcerias com:\n- Universidades para validação científica\n- Secretarias de Educação para testes em escala\n- ONGs focadas em inclusão digital\n\nNosso lema: 'Conectando mentes, transformando futuros.'"
    },
    {
        tags: ["atualização", "novidades", "melhorias", "versão", "lançamento"],
        answer: "Atualizamos a L.U.E constantemente:\n\n🔄 Novos conteúdos toda semana\n✨ Funcionalidades mensais baseadas em feedback\n📱 Atualizações técnicas trimestrais\n\nPróximas novidades no roadmap:\n- Realidade aumentada para ciências\n- Ferramenta de estudo em grupo\n- Integração com mais plataformas\n\nSugira melhorias pelo menu 'Ajuda' no app!"
    },
    {
        tags: ["contato", "suporte", "ajuda", "problema", "reclamação", "sugestão"],
        answer: "Canais de atendimento L.U.E:\n\n📧 Email: suporte@lueeducacao.com.br\n📞 Telefone: 0800 123 4567 (8h-18h, seg-sex)\n💬 Chat no app (resposta em até 2h úteis)\n\nPara emergências pedagógicas:\n- Botão 'Preciso de ajuda agora' no app\n- Rede de psicólogos educacionais parceiros\n\nNossa taxa de resolução no primeiro contato é de 92%!"
    }
];

// Lista de saudações e despedidas
const greetings = {
    hello: [
        "Olá! Sou o assistente virtual da L.U.E. Como posso te ajudar hoje? 😊",
        "Oi! Tudo bem? Estou aqui para tirar suas dúvidas sobre a plataforma L.U.E!",
        "E aí! 👋 Pronto para aprender de um jeito novo? Pergunte o que quiser sobre o app!"
    ],
    goodbye: [
        "Até logo! Lembre-se: na L.U.E, cada dia é uma nova oportunidade para aprender!",
        "Tchau! Se tiver mais dúvidas, estarei aqui. Bons estudos! 📚",
        "Foi um prazer ajudar! Não esqueça de explorar os jogos educativos no app!"
    ],
    thanks: [
        "De nada! Fico feliz em ajudar. Continue explorando a L.U.E!",
        "Não há de quê! Estou aqui sempre que precisar. 😊",
        "Por nada! Se tiver mais perguntas, é só chamar!"
    ]
};

// Sugestões de perguntas
const suggestedQuestions = [
    "Como a L.U.E ajuda alunos com TDAH?",
    "Quais matérias estão disponíveis?",
    "Como faço para me cadastrar?",
    "A L.U.E tem jogos de matemática?",
    "É gratuito ou pago?",
    "Como funciona o sistema de gamificação?",
    "A plataforma é segura para crianças?",
    "Precisa de internet para usar?"
];

// Sistema de Gerenciamento de Conversação
class ConversationManager {
    constructor() {
        this.conversationHistory = [];
        this.maxHistoryLength = 6;
    }
    
    addMessage(sender, message) {
        this.conversationHistory.push({
            sender,
            message,
            timestamp: Date.now()
        });
        
        if (this.conversationHistory.length > this.maxHistoryLength) {
            this.conversationHistory = this.conversationHistory.slice(-this.maxHistoryLength);
        }
    }
    
    getContext() {
        if (this.conversationHistory.length === 0) return '';
        
        const recentMessages = this.conversationHistory
            .slice(-3)
            .map(entry => `${entry.sender === 'user' ? 'Usuário' : 'Assistente'}: ${entry.message}`)
            .join('\n');
        
        return `Histórico recente da conversa:\n${recentMessages}`;
    }
    
    clearHistory() {
        this.conversationHistory = [];
    }
}

// Sistema de Aprendizado
class LearningSystem {
    constructor() {
        this.feedbackData = JSON.parse(localStorage.getItem('lue_feedback') || '{}');
    }
    
    recordInteraction(userQuestion, botResponse, wasHelpful = true) {
        const key = userQuestion.toLowerCase().trim();
        
        if (!this.feedbackData[key]) {
            this.feedbackData[key] = {
                responses: [],
                helpfulCount: 0,
                totalInteractions: 0
            };
        }
        
        this.feedbackData[key].responses.push({
            response: botResponse,
            timestamp: Date.now(),
            helpful: wasHelpful
        });
        
        if (wasHelpful) {
            this.feedbackData[key].helpfulCount++;
        }
        
        this.feedbackData[key].totalInteractions++;
        this.saveToStorage();
    }
    
    getImprovedResponse(question) {
        const key = question.toLowerCase().trim();
        const data = this.feedbackData[key];
        
        if (!data || data.responses.length === 0) return null;
        
        const bestResponse = data.responses.reduce((best, current) => {
            const currentScore = current.helpful ? 1 : 0;
            const bestScore = best.helpful ? 1 : 0;
            return currentScore > bestScore ? current : best;
        });
        
        return bestResponse.response;
    }
    
    saveToStorage() {
        localStorage.setItem('lue_feedback', JSON.stringify(this.feedbackData));
    }
}

// Inicializar sistemas
const conversationManager = new ConversationManager();
const learningSystem = new LearningSystem();
let isApiOnline = false;

// Testar conexão com a API
async function testApiConnection() {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        
        const response = await fetch(`${API_CONFIG.baseURL}/tags`, {
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        isApiOnline = response.ok;
        
        if (isApiOnline) {
            apiStatus.classList.remove('offline');
            statusText.textContent = 'IA Conectada (Llama)';
        } else {
            throw new Error('API não respondeu');
        }
    } catch (error) {
        isApiOnline = false;
        apiStatus.classList.add('offline');
        statusText.textContent = 'IA Offline (Modo Básico)';
        console.warn('API do Llama offline, usando modo básico');
    }
}

// Função para censurar palavrões
function censurarPalavroes(texto) {
    const palavroes = [
        "merda", "bosta", "porra", "caralho", "puta", "fdp", "desgraça", "vagabunda", 
        "arrombado", "cu", "viado", "buceta", "pau", "cuzão", "corna", "babaca", "idiota",
        "imbecil", "retardado", "vadia", "piranha", "filho da puta", "cacete", "porcaria", "pqp", "fds"
    ];
    
    let censurado = texto;

    palavroes.forEach(palavra => {
        const regex = new RegExp(`\\b${palavra}\\b`, 'gi');
        censurado = censurado.replace(regex, "****");
    });

    return censurado;
}

// Função baseada em regras
function getRuleBasedResponse(message) {
    const userMessage = message.toLowerCase().trim();

    // Verifica saudações
    if (/^(oi|olá|ola|eae|e aí|hello|hi|opa|tudo bem|bom dia|boa tarde|boa noite)/.test(userMessage)) {
        return greetings.hello[Math.floor(Math.random() * greetings.hello.length)];
    }
    
    // Verifica despedidas
    if (/^(tchau|adeus|até mais|flw|vlw|obrigado|obrigada|valeu|bye)/.test(userMessage)) {
        return greetings.goodbye[Math.floor(Math.random() * greetings.goodbye.length)];
    }
    
    // Verifica agradecimentos
    if (/^(obrigado|obrigada|grato|grata|agradeço|valeu|thx|thanks)/.test(userMessage)) {
        return greetings.thanks[Math.floor(Math.random() * greetings.thanks.length)];
    }
    
    // Verifica perguntas sobre status do bot
    if (/^(quem é você|você é um bot|é humano|real|pessoa)/.test(userMessage)) {
        return "Sou o assistente virtual da L.U.E, um programa criado para tirar dúvidas sobre nossa plataforma educacional! 😊";
    }
    
    // Busca por temas específicos
    for (let topic of topics) {
        const found = topic.tags.some(tag => {
            const regex = new RegExp(`\\b${tag}\\b`, 'i');
            return regex.test(userMessage);
        });
        
        if (found) {
            const prefix = [
                "Sobre esse assunto...",
                "Ótima pergunta!",
                "Vamos lá:",
                "Entendi sua dúvida.",
                "Posso explicar isso!"
            ][Math.floor(Math.random() * 5)];
            
            return `${prefix} ${topic.answer}`;
        }
    }

    // Resposta padrão
    const fallbackResponses = [
        "Não tenho informações sobre isso no momento. Poderia reformular ou perguntar sobre outro aspecto da L.U.E?",
        "Ainda estou aprendendo! Que tal perguntar sobre como funciona a L.U.E, os conteúdos ou jogos educativos?",
        "Interessante sua pergunta! No momento só posso responder sobre a plataforma L.U.E. Quer saber como ela funciona?",
        "Desculpe, minha especialidade é a plataforma L.U.E. Posso te contar sobre nossos recursos educacionais?",
        "Hmm, não sei responder isso. Mas posso te explicar como a L.U.E ajuda nos estudos! Quer saber como?"
    ];
    
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
}

// Função para chamar a API do Llama
async function callLlamaAPI(userMessage, context) {
    if (!isApiOnline) {
        throw new Error('API offline');
    }

    const prompt = `
Você é um assistente especializado na plataforma educacional L.U.E (Level Up Education). 
Seja útil, preciso e mantenha o foco na plataforma L.U.E.

${context}

Pergunta do usuário: "${userMessage}"

Responda de forma clara e objetiva, focando na plataforma L.U.E. Se a pergunta não for sobre educação ou L.U.E, redirecione gentilmente para o tema.
    `.trim();

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);

    try {
        const response = await fetch(`${API_CONFIG.baseURL}/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: API_CONFIG.model,
                prompt: prompt,
                stream: false,
                options: {
                    temperature: API_CONFIG.temperature,
                    num_predict: API_CONFIG.max_tokens
                }
            }),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error('Erro na API do Llama');
        }

        const data = await response.json();
        return data.response.trim();

    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    }
}

// Função para verificar se a resposta é genérica
function isGenericResponse(response) {
    const genericPatterns = [
        'não tenho informações',
        'ainda estou aprendendo',
        'não sei responder',
        'desculpe, minha especialidade',
        'poderia reformular',
        'hmm, não sei responder'
    ];
    
    const lowerResponse = response.toLowerCase();
    return genericPatterns.some(pattern => lowerResponse.includes(pattern));
}

// Função principal para obter resposta
async function getEnhancedResponse(message) {
    const context = conversationManager.getContext();
    const ruleBasedResponse = getRuleBasedResponse(message);
    
    // Se a resposta baseada em regras não for genérica, usa ela
    if (!isGenericResponse(ruleBasedResponse)) {
        return ruleBasedResponse;
    }
    
    // Tenta usar a IA se disponível
    if (isApiOnline) {
        try {
            const llamaResponse = await callLlamaAPI(message, context);
            
            // Verifica se a resposta do Llama é relevante
            if (isRelevantResponse(llamaResponse)) {
                return formatLlamaResponse(llamaResponse);
            }
        } catch (error) {
            console.warn('Erro ao chamar Llama:', error);
            // Continua com a resposta baseada em regras
        }
    }
    
    return ruleBasedResponse;
}

// Verificar se a resposta é relevante
function isRelevantResponse(response) {
    if (!response || response.length < 10) return false;
    
    const irrelevantPatterns = [
        'não posso ajudar',
        'não tenho informações',
        'não sei',
        'como um modelo de linguagem',
        'como uma ia'
    ];
    
    const lowerResponse = response.toLowerCase();
    return !irrelevantPatterns.some(pattern => lowerResponse.includes(pattern));
}

// Formatar resposta do Llama
function formatLlamaResponse(response) {
    // Remove marcações desnecessárias e formata
    return response
        .replace(/\[.*?\]/g, '') // Remove colchetes
        .replace(/\*\*(.*?)\*\*/g, '$1') // Remove negrito
        .trim();
}

// Mostrar indicador de digitação
function showTypingIndicator() {
    const typingElement = document.createElement("div");
    typingElement.classList.add("message", "bot-message", "typing");
    typingElement.innerHTML = `
        <div class="bot-avatar">L.U.E</div>
        <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    chatBody.appendChild(typingElement);
    chatBody.scrollTop = chatBody.scrollHeight;
    return typingElement;
}

// Remover indicador de digitação
function hideTypingIndicator(typingElement) {
    if (typingElement && typingElement.parentNode) {
        typingElement.parentNode.removeChild(typingElement);
    }
}

// Adicionar mensagem ao chat
function addMessage(sender, text) {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message");
    
    const time = new Date().toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });

    if (sender === "user") {
        messageElement.classList.add("user-message");
        messageElement.innerHTML = `
            <div class="message-content">
                ${text.replace(/\n/g, '<br>')}
                <div class="message-time">${time}</div>
            </div>
        `;
    } else {
        messageElement.classList.add("bot-message");
        messageElement.innerHTML = `
            <div class="bot-avatar">L.U.E</div>
            <div class="message-content">
                ${text.replace(/\n/g, '<br>')}
                <div class="message-time">${time}</div>
            </div>
        `;
    }

    chatBody.appendChild(messageElement);
    chatBody.scrollTop = chatBody.scrollHeight;
}

// Enviar mensagem
async function sendMessage() {
    let message = userInput.value.trim();
    if (message === "") return;

    const censoredMessage = censurarPalavroes(message);
    addMessage("user", censoredMessage);
    userInput.value = "";
    userInput.focus();

    // Adiciona ao histórico
    conversationManager.addMessage('user', censoredMessage);

    // Verifica palavrões
    if (censoredMessage.includes("****")) {
        setTimeout(() => {
            addMessage("bot", "Por favor, evite palavrões. Queremos manter um ambiente respeitoso para todos. 😊");
            conversationManager.addMessage('bot', "Pedido para evitar palavrões");
        }, 500);
        return;
    }

    // Mostra indicador de digitação
    const typingIndicator = showTypingIndicator();

    // Busca resposta
    setTimeout(async () => {
        try {
            const response = await getEnhancedResponse(message);
            hideTypingIndicator(typingIndicator);
            addMessage("bot", response);
            conversationManager.addMessage('bot', response);
            
            // Registra a interação para aprendizado
            learningSystem.recordInteraction(message, response, true);
            
        } catch (error) {
            hideTypingIndicator(typingIndicator);
            const fallbackResponse = getRuleBasedResponse(message);
            addMessage("bot", fallbackResponse);
            conversationManager.addMessage('bot', fallbackResponse);
        }
    }, 1000 + Math.random() * 1000);
}

// Mostrar sugestões
function showSuggestions() {
    suggestionsContainer.innerHTML = '';
    suggestedQuestions.forEach(question => {
        const suggestion = document.createElement('div');
        suggestion.classList.add('suggestion');
        suggestion.textContent = question;
        suggestion.addEventListener('click', () => {
            userInput.value = question;
            userInput.focus();
        });
        suggestionsContainer.appendChild(suggestion);
    });
}

// Event Listeners
sendButton.addEventListener('click', sendMessage);

userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

userInput.addEventListener('input', function() {
    if (this.value.trim() === '') {
        showSuggestions();
    } else {
        suggestionsContainer.innerHTML = '';
    }
});

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    showSuggestions();
    testApiConnection();
    
    // Mensagem de boas-vindas
    setTimeout(() => {
        addMessage('bot', greetings.hello[0]);
        conversationManager.addMessage('bot', greetings.hello[0]);
    }, 1000);
});

// Focar no input ao carregar
window.addEventListener('load', () => {
    userInput.focus();
});