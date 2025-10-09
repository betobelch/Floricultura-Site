# 🌸 Floricultura Elegante

Site moderno e sofisticado para floricultura com sistema de temas personalizáveis.

## ✨ Características

- **Sistema de Temas Dinâmico**: 3 temas pré-configurados (Clássico, Elegante, Moderno)
- **Design Responsivo**: Adaptável para desktop, tablet e mobile
- **Cores Formais**: Paleta sofisticada com verde floresta, rosa suave e tons neutros
- **Tipografia Elegante**: Combinação de Cormorant Garamond e Inter
- **Animações Suaves**: Transições e efeitos hover refinados
- **Formulário de Contato**: Sistema completo com validação
- **Newsletter**: Seção de inscrição integrada
- **Performance**: HTML, CSS e JavaScript puro (sem frameworks)

## 🎨 Temas Disponíveis

### Tema Clássico (Padrão)
- Verde floresta (#2d5016)
- Rosa suave (#d4a5a5)
- Bege claro (#f5f1e8)

### Tema Elegante
- Preto profundo (#1a1a1a)
- Bege sofisticado (#c9b8a3)
- Creme (#f8f6f3)

### Tema Moderno
- Cinza escuro (#2c3e50)
- Azul acinzentado (#7f8c8d)
- Cinza claro (#ecf0f1)

## 🚀 Como Usar

1. **Abrir o site**:
   - Abra o arquivo `index.html` em qualquer navegador moderno
   - Ou use um servidor local como Live Server (VS Code)

2. **Trocar temas**:
   - Clique nos botões circulares no lado direito da tela
   - O tema escolhido será salvo automaticamente no navegador

## 📁 Estrutura de Arquivos

\`\`\`
floricultura-site/
│
├── index.html          # Estrutura HTML principal
├── styles.css          # Estilos e sistema de temas
├── script.js           # Funcionalidades interativas
└── README.md           # Documentação
\`\`\`

## 🎨 Personalizar Temas

### Adicionar um Novo Tema

1. Abra o arquivo `styles.css`
2. Adicione um novo tema após os existentes:

\`\`\`css
[data-theme="seu-tema"] {
  --primary: #sua-cor-primaria;
  --secondary: #sua-cor-secundaria;
  --accent: #sua-cor-destaque;
  --background: #sua-cor-fundo;
  --surface: #sua-cor-superficie;
  --text: #sua-cor-texto;
  --text-light: #sua-cor-texto-claro;
}
\`\`\`

3. Abra o arquivo `script.js`
4. Adicione o botão do novo tema na função `createThemeButtons()`:

\`\`\`javascript
{ name: 'seu-tema', color: '#sua-cor-primaria', label: 'Seu Tema' }
\`\`\`

### Modificar Tema Existente

Edite as variáveis CSS em `styles.css` dentro do seletor `[data-theme="nome-do-tema"]`.

## 🛠️ Tecnologias

- **HTML5**: Estrutura semântica
- **CSS3**: Variáveis CSS, Flexbox, Grid, Animações
- **JavaScript ES6+**: Manipulação DOM, LocalStorage
- **Google Fonts**: Cormorant Garamond, Inter

## 📱 Seções do Site

1. **Hero**: Banner principal com call-to-action
2. **Sobre**: Informações da floricultura com estatísticas
3. **Produtos**: Galeria de arranjos florais
4. **Serviços**: Lista de serviços oferecidos
5. **Contato**: Formulário completo com validação
6. **Footer**: Newsletter e informações de contato

## 🎯 Funcionalidades JavaScript

- **Troca de Temas**: Sistema dinâmico com persistência
- **Menu Mobile**: Navegação responsiva
- **Scroll Suave**: Navegação entre seções
- **Validação de Formulário**: Verificação de campos
- **Animações de Scroll**: Elementos aparecem ao rolar a página
- **LocalStorage**: Salva preferências do usuário

## 🌐 Compatibilidade

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Licença

Este projeto é de código aberto e está disponível para uso pessoal e comercial.

## 💡 Dicas de Personalização

- **Imagens**: Substitua os placeholders em `src="/placeholder.svg..."` por suas próprias imagens
- **Textos**: Edite o conteúdo diretamente no `index.html`
- **Cores**: Use o sistema de temas para manter consistência visual
- **Fontes**: Troque as fontes no `<head>` do HTML e nas variáveis CSS

## 🤝 Suporte

Para dúvidas ou sugestões, entre em contato através do formulário no site.

---

Desenvolvido com 🌹 para floriculturias que valorizam elegância e sofisticação.
