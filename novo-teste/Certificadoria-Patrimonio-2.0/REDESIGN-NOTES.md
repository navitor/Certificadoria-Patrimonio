# Redesign visual — Patrimônio

## O que mudou
- Identidade visual minimalista com paleta neutra e azul institucional.
- Navegação superior com atalhos para Visão geral, Certificados e Vencimentos.
- Cabeçalho mais compacto, preservando a imagem de marca já usada no projeto.
- Cartões, filtros, botões, formulários e modais com acabamento mais discreto.
- Ajustes responsivos para tablet e celular.
- Temas claro e escuro refinados, mantendo a chave `certs_theme`.

## O que foi preservado
- `scripts.js` e a lógica de cadastro, edição, exclusão e restauração.
- Chaves de armazenamento local existentes.
- Estrutura de backup/importação/exportação.
- Integração de consulta de sócios e demais elementos existentes.
- Backend Django, modelos e rotas.

## Observações
- A navegação "Vencimentos" aplica o filtro já existente de vencimento em até 30 dias.
- O redesign é concentrado em `index.html`; arquivos de backend e dados não foram alterados.
- Antes de publicar, valide em uma cópia e faça backup dos dados locais.
