# To-Do List

Aplicação web simples para criar e acompanhar uma lista de tarefas. O projeto foi desenvolvido com Next.js, React e TypeScript, com foco na prática de componentes, propriedades (`props`), gerenciamento de estado com `useState` e estilização com Tailwind CSS.

## Funcionalidades

- Adicionar tarefas à lista.
- Limpar o campo de texto após cada adição.
- Exibir as tarefas dinamicamente.
- Marcar e desmarcar tarefas por meio de caixas de seleção.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| Next.js 16 | Estrutura da aplicação e roteamento com App Router |
| React 19 | Componentes e gerenciamento de estado |
| TypeScript | Tipagem estática |
| Tailwind CSS 4 | Estilização da interface |
| ESLint 9 | Análise estática do código |

## Pré-requisitos

- Node.js 20.9 ou superior.
- npm.

## Como executar

1. Clone ou baixe este repositório e abra a pasta do projeto no terminal.
2. Instale as dependências:

   ```bash
   npm ci
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Acesse [http://localhost:3000](http://localhost:3000) no navegador.

Não é necessário configurar variáveis de ambiente, banco de dados ou servidor de API. O layout utiliza fontes do Google por meio de `next/font`, portanto precisa conseguir acessar o Google Fonts durante a compilação de produção. Caso o download falhe, verifique a conexão e o acesso a `fonts.googleapis.com`. Em desenvolvimento, o Next.js pode utilizar uma fonte alternativa.

## Outros comandos

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a versão de produção. |
| `npm run start` | Inicia a aplicação após a compilação de produção. |
| `npm run lint` | Executa o ESLint. |

## Estrutura do projeto

```text
to-do/
├── public/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── tarefa.tsx
│       └── output.tsx
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── LICENSE
```

- `page.tsx`: mantém o estado do campo de texto e da lista de tarefas, além de controlar a adição de novos itens.
- `tarefa.tsx`: componente de entrada de texto controlado por propriedades.
- `output.tsx`: renderiza as tarefas recebidas por propriedades, cada uma com uma caixa de seleção.
- `layout.tsx`: define a estrutura global da aplicação.
- `globals.css`: importa o Tailwind CSS.

## Funcionamento

O texto digitado é armazenado em um estado do React. Ao clicar em **Adicionar**, uma nova lista é criada com as tarefas anteriores e o novo item. O campo de entrada é limpo e o componente de saída recebe a lista atualizada para renderização.

As caixas de seleção utilizam o comportamento nativo do HTML. A aplicação não armazena o estado de conclusão das tarefas nem os próprios itens de forma persistente.

## Possíveis melhorias

- [ ] Impedir a adição de tarefas vazias.
- [ ] Permitir editar e excluir tarefas.
- [ ] Controlar o estado de conclusão das tarefas.
- [ ] Salvar as tarefas no navegador com `localStorage`.
- [ ] Adaptar a interface a diferentes tamanhos de tela.

## Licença

Este projeto está sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais informações.

## Autor

Isack Perovano
