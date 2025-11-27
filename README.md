# 🎨 Fundo Mágico

O "Fundo Mágico" é uma aplicação web que utiliza o poder da Inteligência Artificial para transformar descrições textuais em backgrounds incríveis com código HTML e CSS. Basta descrever o que você imagina, e a aplicação gera o código e uma pré-visualização em tempo real.

## ✨ Funcionalidades

- **Geração por IA**: Descreva um estilo, cores ou um conceito, e a IA criará o código correspondente.
- **Pré-visualização Instantânea**: Veja o resultado do background gerado diretamente na página.
- **Código Pronto para Uso**: Copie facilmente o código HTML e CSS para usar em seus próprios projetos.
- **Interface Simples e Intuitiva**: Foco total na experiência do usuário, sem distrações.
- **Design Responsivo**: Funciona bem em desktops e dispositivos móveis.

## 🎥 Demonstração

Veja o "Fundo Mágico" em ação!

![Demonstração do Fundo Mágico](./src/images/animação.gif)

> **Dica**: Para gravar a tela em formato GIF, você pode usar ferramentas gratuitas como [ScreenToGif](https://www.screentogif.com/) (Windows) ou [Kap](https://getkap.co/) (macOS).

## 🚀 Tecnologias Utilizadas

Este projeto foi construído com uma combinação de tecnologias de frontend e uma poderosa ferramenta de automação no backend.

### Frontend
- **HTML5**: Para a estrutura da página.
- **CSS3**: Para estilização, layout e design responsivo.
- **JavaScript (Vanilla)**: Para a interatividade do usuário, manipulação do DOM e comunicação com o backend.

### Backend e IA
- **n8n.cloud**: O cérebro por trás da geração mágica! O backend da aplicação é um workflow construído na plataforma de automação **n8n**.

## 🤖 Como o n8n foi utilizado?

O n8n foi a peça-chave para conectar a interface do usuário com a capacidade de geração de código da Inteligência Artificial. O fluxo de trabalho criado no n8n é responsável por:

1.  **Receber a Requisição**: Um nó de Webhook aguarda a descrição enviada pelo frontend quando o usuário clica em "Gerar Background Mágico".
2.  **Processar com IA**: O texto recebido é enviado para um modelo de linguagem de IA (como o GPT da OpenAI) com um prompt específico para gerar código HTML e CSS.
3.  **Formatar a Resposta**: O workflow extrai o código gerado pela IA.
4.  **Enviar de Volta**: A resposta, contendo o HTML e o CSS, é enviada de volta para a aplicação frontend em formato JSON.

O uso do n8n permitiu criar um backend robusto e funcional sem a necessidade de escrever e hospedar um servidor tradicional, acelerando o desenvolvimento e simplificando a manutenção.

## 🔧 Como Executar o Projeto

Como o frontend é composto por arquivos estáticos, você pode simplesmente executar o projeto localmente.

1.  Clone ou baixe este repositório.
2.  Abra o arquivo `index.html` em seu navegador de preferência.

> **Nota**: É necessária uma conexão com a internet para que a funcionalidade de geração de background funcione, pois ela depende da comunicação com o webhook do n8n.

## 📂 Estrutura de Arquivos

```
fundo-magico/
├── index.html
├── README.md
└── src/
    ├── css/
    └── js/
```

---

Desenvolvido com ❤️ por Carla.
