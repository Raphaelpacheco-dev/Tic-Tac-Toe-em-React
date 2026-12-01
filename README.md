# Tic-Tac-Toe em React

## Descrição
Jogo da velha (Tic-Tac-Toe) desenvolvido em React a partir do tutorial estudado em aula, para a atividade avaliativa **AV2 – Revisão 1** da disciplina de Coding. Dois jogadores (X e O) se alternam em um tabuleiro 3x3; o jogo detecta vitória e empate, mostra o próximo jogador, mantém um histórico de jogadas e permite reiniciar a partida.

## Tecnologias
- React 18
- JavaScript (ES6+) / JSX
- Vite (servidor de desenvolvimento e build)
- Git e GitHub

## Como executar
Requisitos: [Node.js](https://nodejs.org) 18 ou superior e Git.

```bash
git clone URL_DO_REPOSITORIO
cd coding-tictac-toe
npm install
npm run dev
```
Abra o endereço exibido no terminal (normalmente http://localhost:5173).

## Como jogar
1. O jogador **X** começa; depois os jogadores se alternam.
2. Clique em uma casa vazia para marcar.
3. Vence quem completar três marcas iguais em linha, coluna ou diagonal (a sequência fica destacada).
4. Se as nove casas forem preenchidas sem vencedor, o jogo termina em **empate**.
5. Casas ocupadas não podem ser sobrescritas e, após o fim, não há novas jogadas.
6. Use **Reiniciar jogo** para recomeçar ou o **Histórico** para voltar a uma jogada anterior.

## Equipe
| Integrante | Papel | Contribuições |
|------------|-------|---------------|
| Rony Gabriel | Scrum Master | _Organização das tarefas, acompanhamento do planejamento, revisão de PRs_ |
| Raphael Pacheco | Desenvolvedor | _Ex.: componentes Square e Board_ |
| Cauã Melo | Desenvolvedor | _Ex.: componente Game, histórico, reinício_ |
| João Cirilo | Testador | _Ex.: testes T01–T02_ |
|Flávia Regina | Testador | _Ex.: testes T03–T04_ |
|Ricardo Barreto | Testador | _Ex.: testes T05-T06_ |
|Brenda Naiane | Testador | _Ex.: testes T07-T08_ |
|Thiago Arthur | Testador | _Ex.: testes T09-T10_ |

## Processo Git
- `main`: versão estável do projeto.
- Cada tarefa em uma branch própria (ex.: `feature/tabuleiro`, `feature/reiniciar`, `fix/jogada-ocupada`).
- Commits pequenos e com mensagens descritivas (ex.: "Corrige bloqueio de jogada em posição ocupada").
- Integração na `main` somente via Pull Request, revisado por um integrante diferente do autor.
- Testadores executam os cenários antes do merge final.
- `node_modules` não é versionado (`.gitignore`).

## Testes
Preencher durante a execução real dos testes (Passou / Falhou).

| Teste | Cenário | Resultado esperado | Resultado | Observações |
|-------|---------|--------------------|-----------|-------------|
| T01 | Abrir o jogo | Tabuleiro e informações exibidos | Aprovado | |
| T02 | Realizar uma jogada | Marca aparece na posição | Aprovado | |
| T03 | Jogadas alternadas | Alterna entre X e O | Aprovado | |
| T04 | Posição ocupada | Posição não é sobrescrita | Aprovado | |
| T05 | Sequência vencedora | Vencedor identificado | Aprovado | |
| T06 | Continuar após vitória | Novas jogadas bloqueadas | Aprovado | |
| T07 | Reiniciar o jogo | Tabuleiro volta ao inicial | Aprovado | |
| T08 | Verificar empate | Empate identificado | Aprovado | |
| T09 | Atualizar a página | Abre sem erros | Aprovado | |
| T10 | observar se tem erros | fazer funcionar | Aprovado | |

### Defeitos encontrados
| ID | Descrição | Como reproduzir | Corrigido? |
|----|-----------|-----------------|------------|
| | | | |

## Capturas de tela
_Adicionar prints em `docs/` e referenciar aqui: `![Jogo](docs/jogo.png)`_
