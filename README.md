# Refund

Aplicação web para **solicitação de reembolso** de despesas. Permite cadastrar despesas por categoria e valor, visualizar o total e gerenciar a lista de solicitações.

## Demonstração

![Demonstração da aplicação Refund](./img/Refund-js.gif)

## Funcionalidades

- **Cadastro de despesas**: nome da despesa, categoria e valor
- **Categorias**: Alimentação, Hospedagem, Serviços, Transporte e Outros
- **Lista de solicitações**: exibe todas as despesas adicionadas com ícone por categoria
- **Total em tempo real**: soma automática dos valores e contagem de despesas
- **Remoção**: exclusão de itens da lista pelo ícone de remover
- **Formatação**: valores exibidos em Real (R$) no padrão pt-BR

## Tecnologias

- HTML5
- CSS3 (custom properties, flexbox)
- JavaScript (DOM, FormData, eventos)
- Google Fonts (Open Sans)

## Estrutura do projeto

```
refund/
├── index.html      # Página principal
├── styles.css      # Estilos da aplicação
├── script.js       # Lógica (formulário, lista, totais)
├── img/            # Ícones e assets
│   ├── logo.svg
│   ├── Refund-js.gif
│   ├── Alimentação.svg
│   ├── Hospedagem.svg
│   ├── Serviços.svg
│   ├── Transporte.svg
│   ├── Outros.svg
│   └── remove.svg
└── README.md
```

---
