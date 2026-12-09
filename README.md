# ABDI Quiz

Banco de questões comentadas para o Processo Seletivo da **ABDI** — perfil **API – Desenvolvimento de TI**.

App estático (PWA), funciona offline e pode ser instalado no celular.

## Como usar

- **Treino livre:** feedback imediato, com explicação de cada alternativa e a "pegadinha" da banca.
- **Simulado:** sem feedback durante as questões; gabarito comentado no final, com pontuação ponderada (0,65 para específicas; 0,30 para institucionais e gerais).
- **Revisar erros:** revisão espaçada em 1, 3 e 7 dias.
- **Estatísticas:** acerto por bloco e últimos 7 dias.

O progresso fica salvo no `localStorage` do navegador.

## Sincronização entre aparelhos (Firebase)

O app sincroniza o progresso entre celular e computador via **Firebase Auth (Google) + Firestore**.

1. No console do Firebase: ative **Authentication → Google**.
2. Crie o **Firestore Database** (modo produção).
3. Em **Authentication → Settings → Authorized domains**, adicione `crishalls.github.io` (e `localhost`, se for testar).
4. Em **Firestore → Rules**, cole o conteúdo de [`firestore.rules`](firestore.rules).
5. No app, toque em **Entrar com Google** nos dois aparelhos, com a mesma conta.

O que sincroniza: histórico de respostas, erros e dias. O merge é feito por `id + timestamp`, sem duplicar. Funciona offline e envia quando a conexão volta.

A configuração em `firebase-config.js` é pública (as chaves do Firebase Web não são segredo). A proteção é feita pelas regras do Firestore.

## Estrutura

```
index.html      → app (UI + lógica)
questoes.js     → banco de questões (window.QUESTOES)
manifest.json   → metadados PWA
sw.js           → service worker (cache offline)
icon-192.png    → ícone
icon-512.png    → ícone
```

## Como adicionar questões

Edite `questoes.js` e acrescente um objeto ao array:

```js
{
  id: "TI-BD-001",
  area: "especifica",              // "especifica" | "institucional" | "geral"
  bloco: "Banco de Dados",
  tema: "SQL",
  enunciado: "...",
  alternativas: { A:"...", B:"...", C:"...", D:"...", E:"..." },
  correta: "B",
  comentarios: {
    A: "Errada: ...",
    B: "Correta: ...",
    C: "Errada: ...",
    D: "Errada: ...",
    E: "Errada: ..."
  },
  pegadinha: "O erro clássico que a banca explora.",
  fonte: "autoral",                // ou "fgv"
  dificuldade: "media"             // "facil" | "media" | "dificil"
}
```

Boas práticas:
- Sempre explicar **por que cada alternativa está errada**, não só a correta.
- Preencher `pegadinha` com a confusão típica.
- Usar `fonte: "fgv"` apenas para questões reais de provas.
- Depois de editar, suba a versão do cache no `sw.js` (`abdiq-v1` → `abdiq-v2`) para os usuários receberem a atualização.

## Publicar no GitHub Pages

1. Settings → Pages
2. Source: **Deploy from a branch**
3. Branch: **master** / folder **/(root)**
4. Salvar

URL: `https://crishalls.github.io/abdi_quiz/`

## Instalar no celular

- **Android/Chrome:** abrir a URL → menu → *Adicionar à tela inicial*
- **iPhone/Safari:** abrir a URL → compartilhar → *Adicionar à Tela de Início*

## Aviso

As questões são **autorais**, escritas no estilo FGV, para fins de estudo. Não são questões oficiais da banca.
