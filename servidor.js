const express = require('express');
const cors = require('cors');
const bancoDeQuestoes = require('./bancoDeQuestoes.js');

const app = express();
app.use(cors());
app.use(express.json());

// Endpoint para obter a lista de disciplinas
app.get('/disciplinas', (req, res) => {
    res.json(Object.keys(bancoDeQuestoes));
});

// Endpoint para obter uma questão aleatória de uma disciplina
app.post('/questao/:disciplina', (req, res) => {
    const disciplina = decodeURIComponent(req.params.disciplina);
    const questoesVistas = req.body.vistas || [];

    const questoesDaDisciplina = bancoDeQuestoes[disciplina];

    if (!questoesDaDisciplina || questoesDaDisciplina.length === 0) {
        return res.status(404).json({ erro: 'Nenhuma questão encontrada para esta disciplina.' });
    }

    let questoesDisponiveis = questoesDaDisciplina.filter(q => !questoesVistas.includes(q.id));

    if (questoesDisponiveis.length === 0) {
        questoesDisponiveis = questoesDaDisciplina;
    }

    const indiceAleatorio = Math.floor(Math.random() * questoesDisponiveis.length);
    const questao = questoesDisponiveis[indiceAleatorio];

    const { respostaCorreta, ...questaoParaEnviar } = questao;
    res.json(questaoParaEnviar);
});

// Endpoint para verificar a resposta
app.post('/verificar-resposta', (req, res) => {
    const { questaoId, respostaUsuario, disciplina } = req.body;

    if (!disciplina || !bancoDeQuestoes[disciplina]) {
         return res.status(400).json({ erro: 'Disciplina inválida.' });
    }

    const questaoOriginal = bancoDeQuestoes[disciplina].find(q => q.id === questaoId);

    if (!questaoOriginal) {
        return res.status(404).json({ erro: 'Questão não encontrada.' });
    }

    const acertou = questaoOriginal.respostaCorreta === respostaUsuario;

    if (acertou) {
        res.json({
            acertou: true,
            justificativa: "Parabéns, resposta correta!"
        });
    } else {
        res.json({
            acertou: false,
            justificativa: questaoOriginal.justificativa
        });
    }
});

// --- ENDPOINTS PARA O MODO SIMULADO ---

// Endpoint para gerar um simulado completo
app.get('/simulado', (req, res) => {
    const estruturaSimulado = {
        "Língua Portuguesa": 8,
        "Raciocínio Lógico-Matemático": 6,
        "Direito Administrativo": 5,
        "Direito Penal": 5,
        "Direitos Humanos": 5,
        "Legislação de Trânsito": 6,
        "Física": 5
    };

    let simulado = [];
    try {
        for (const disciplina in estruturaSimulado) {
            const numeroDeQuestoes = estruturaSimulado[disciplina];
            const todasAsQuestoes = bancoDeQuestoes[disciplina];
            
            if (!todasAsQuestoes) continue;

            // Embaralha e pega o número de questões necessárias
            const questoesEmbaralhadas = [...todasAsQuestoes].sort(() => 0.5 - Math.random());
            simulado.push(...questoesEmbaralhadas.slice(0, numeroDeQuestoes));
        }

        // Embaralha a ordem final do simulado
        simulado.sort(() => 0.5 - Math.random());
        
        const simuladoParaEnviar = simulado.map(q => {
            const { respostaCorreta, ...questao } = q;
            const disciplinaDaQuestao = Object.keys(bancoDeQuestoes).find(key => bancoDeQuestoes[key].some(item => item.id === q.id));
            return { ...questao, disciplina: disciplinaDaQuestao };
        });

        res.json(simuladoParaEnviar);

    } catch (error) {
        console.error("Erro ao gerar simulado:", error);
        res.status(500).json({ erro: "Não foi possível gerar o simulado." });
    }
});

// Endpoint para corrigir um simulado completo (LÓGICA CORRIGIDA)
app.post('/corrigir-simulado', (req, res) => {
    const { respostas, idsSimulado } = req.body;
    
    if (!respostas || !idsSimulado) {
        return res.status(400).json({ erro: "Dados insuficientes para correção." });
    }

    let acertos = 0;
    let erros = 0;
    const resultados = [];
    const respostasMap = new Map(respostas.map(r => [r.questaoId, r.resposta]));

    idsSimulado.forEach(questaoId => {
        let questaoOriginal = null;
        let disciplinaDaQuestao = '';

        for (const disciplina in bancoDeQuestoes) {
            const encontrada = bancoDeQuestoes[disciplina].find(q => q.id === questaoId);
            if (encontrada) {
                questaoOriginal = encontrada;
                disciplinaDaQuestao = disciplina;
                break;
            }
        }

        if (questaoOriginal) {
            const respostaUsuario = respostasMap.get(questaoId) || null;
            const acertou = questaoOriginal.respostaCorreta === respostaUsuario;
            
            if (respostaUsuario !== null) {
                if (acertou) {
                    acertos++;
                } else {
                    erros++;
                }
            }

            resultados.push({
                ...questaoOriginal,
                disciplina: disciplinaDaQuestao,
                respostaUsuario: respostaUsuario,
                acertou: acertou
            });
        }
    });

    const pontuacaoLiquida = acertos - erros;
    const emBranco = idsSimulado.length - (acertos + erros);

    res.json({
        acertos,
        erros,
        emBranco,
        pontuacaoLiquida,
        resultados
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor de questões rodando na porta ${PORT}`);
    console.log('---');
    console.log('Endpoints disponíveis:');
    console.log(`GET http://localhost:${PORT}/disciplinas`);
    console.log(`GET http://localhost:${PORT}/simulado`);
    console.log(`POST http://localhost:${PORT}/questao/:disciplina`);
    console.log(`POST http://localhost:${PORT}/verificar-resposta`);
    console.log(`POST http://localhost:${PORT}/corrigir-simulado`);
});

