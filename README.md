# 🎯 ClueWord

Jogo de adivinhação de palavras (estilo Forca/Termo) desenvolvido como meu primeiro projeto estudando **React** + **TypeScript**.

O jogador recebe uma dica e tenta descobrir a palavra secreta, letra por letra, com um número limitado de tentativas.

## 📸 Demonstração

<img width="966" height="617" alt="image" src="https://github.com/user-attachments/assets/08a5c514-bcec-4220-b73e-ea1854aa2bbf" />


## 🚀 Tecnologias utilizadas

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- CSS Modules

## ✨ Funcionalidades

- Sorteio aleatório de um desafio (palavra + dica) a cada partida
- Exibição dinâmica da palavra, com a quantidade de letras variando conforme o desafio sorteado
- Validação de letras repetidas
- Contagem de pontuação (acertos)
- Histórico de letras já utilizadas
- Encerramento automático do jogo ao acertar a palavra ou esgotar as tentativas
- Reinício do jogo com confirmação

## 🧠 O que aprendi neste projeto

Este foi meu primeiro contato prático com React. Durante o desenvolvimento, estudei e apliquei:

- **Componentização**: dividir a interface em componentes reutilizáveis (`Header`, `Tip`, `Letter`, `Input`, `Button`, `LettersUsed`)
- **Props e tipagem com TypeScript**: incluindo `union types`, props opcionais com valores padrão, e reaproveitamento de tipos (`React.ComponentProps`)
- **`useState`**: gerenciamento de estado (pontuação, letra digitada, letras usadas, desafio atual) e inicialização "preguiçosa" (lazy initialization)
- **`useEffect`**: sincronização com o DOM (manter o foco no input) e verificação de condições de fim de jogo
- **`useCallback`**: estabilização de referências de função para evitar execuções desnecessárias de efeitos
- **`useRef`**: acesso direto a um elemento DOM (`input`) sem disparar re-renderizações
- **Renderização e re-renderização**: entendimento do ciclo de cálculo do Virtual DOM e commit no DOM real
- **CSS Modules**: estilização isolada por componente

## 🔧 Como rodar o projeto

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/clueword.git

# Entre na pasta do projeto
cd clueword

# Instale as dependências
npm install

# Rode o projeto
npm run dev
```

## 📂 Estrutura do projeto

```
src/
├── assets/
├── components/
│   ├── Button/
│   ├── Header/
│   ├── Input/
│   ├── Letter/
│   └── LettersUsed/
│   ├── Tip/
├── utils/
│   └── words.ts
├── app.module.css
└── App.tsx
```

## 📝 Status

Projeto concluído com apoio de aulas, atualmente em processo de refatoração para fixação de conceitos.

---

Feito por Higor Duarte 👋
