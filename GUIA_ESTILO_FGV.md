# Guia de estilo FGV — para padronizar o banco

**Fonte analisada:** OpenGabarito (2.339 provas da FGV; 146.579 questões).
**Amostra principal:** FGV – DATAPREV 2026 – Analista de Tecnologia da Informação – Gestão de Serviço de TIC.

---

## 1. O padrão que a FGV usa (observado)

1. **Enunciado contextualizado (caso concreto).** Em vez de "o que é X?", a FGV monta uma situação: "Considere um projeto orçado em R$ 1 milhão, 30% concluído, R$ 900 mil gastos..." e pergunta o conceito aplicado.
2. **Formato "analise as afirmativas".** Muito comum:
   - I. ...
   - II. ...
   - III. ...
   - "Está correto o que se afirma em"
   - Alternativas combinando: "I, apenas"; "I e II, apenas"; "I e III"; "II e III"; "I, II e III".
3. **Cinco alternativas (A–E).** Sem exceção.
4. **Comandos típicos:** "assinale a afirmativa correta", "assinale a afirmativa incorreta", "exceto", "é correto afirmar que".
5. **Distratores plausíveis.** Cada alternativa errada tem um erro conceitual fino (troca de sigla, inversão de definição, generalização).
6. **Aplicação, não decoreba.** A questão marcada como "fácil" exigia calcular/interpretar indicadores (valor agregado x custo real; IDC), não apenas lembrar a sigla.
7. **Português:** semântica, reescrita, ambiguidade, inferência, crase, regência. Enunciados curtos com opções semanticamente próximas.
8. **Raciocínio Lógico:** proposições, tabelas-verdade, equivalências, sequências, diagramas.
9. **Informática:** casos de uso (planilha, rede, segurança) + leis (LAI, Marco Civil, LGPD).

## 2. O que o nosso banco já tem

- 5 alternativas (A–E) ✅
- Uma resposta correta ✅
- Comentário por alternativa ✅
- "Pegadinha" ✅
- Foco no conteúdo do Anexo II ✅

## 3. O que falta para ficar "cara de FGV"

- **Contextualizar** parte das questões (hoje são diretas: "o que é X?").
- **Introduzir o formato "analise as afirmativas I, II, III"** em alguns blocos.
- **Usar os comandos da banca** ("assinale a incorreta", "exceto").
- **Aumentar o enunciado** para 2–4 linhas nos temas de gestão (projetos, SLA, ITIL, métricas).
- **Criar distratores com erro fino**, não óbvio.

## 4. Checklist para escrever questão no estilo FGV

- [ ] O enunciado tem um contexto (caso, situação, tabela ou projeto)?
- [ ] O comando está explícito ("assinale a correta", "exceto", "está correto o que se afirma em")?
- [ ] São 5 alternativas (A–E)?
- [ ] Cada distrator tem um erro conceitual identificável?
- [ ] A resposta exige aplicar o conceito, não só lembrar o nome?
- [ ] Há "pegadinha" (troca de sigla, inversão, generalização)?
- [ ] O comentário explica por que cada alternativa está errada?
- [ ] A questão está ligada a um subitem do Anexo II?

## 5. Direitos autorais (importante)

As questões da FGV são protegidas por direito autoral. O OpenGabarito as disponibiliza para fins didáticos, mas **não devemos copiá-las para um repositório público**.

Regra do projeto:
- **App público (`abdi_quiz`)**: apenas questões **autorais** (`fonte: "autoral"`), escritas no estilo FGV.
- **Questões reais da FGV**: usar para **estudo local/privado** (OpenGabarito direto, PDF baixado em `provas_fgv/`), sem publicar no repositório.
- Se um dia quisermos um banco com questões oficiais, ele fica em repositório **privado** ou em app local.

## 6. Plano de padronização

1. **Agora:** manter as 70 específicas (conceito) e adicionar, por bloco, **2 questões contextualizadas** no estilo FGV (total +14).
2. **Institucional e gerais:** já nascer no estilo FGV (caso + afirmativas quando fizer sentido).
3. **Treino de estilo real:** usar o OpenGabarito para Português, Lógica e Informática (questões oficiais), sem copiar para o app.
4. **Simulados:** misturar autorais (conteúdo do edital) + oficiais (estilo), no modo simulado.
