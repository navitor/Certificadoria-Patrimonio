# Versão de teste — novo layout

Esta versão aplica o layout do arquivo `certificados-novo-layout.html` ao projeto e conecta os controles principais a dados reais do navegador.

## Funcionalidades adaptadas
- Listagem com resumo clicável, pesquisa, filtros por vencimento e tipo e ordenação A-Z/Z-A.
- Cadastro, edição e exclusão lógica (lixeira), com restauração.
- Persistência no `localStorage` usando as mesmas chaves e os mesmos campos do aplicativo anterior (`certificados_escritorio` e `certificados_lixeira`).
- Exportação e importação JSON; importação aceita lista JSON ou objeto com `certificados`/`data`.
- Tentativa de carregar `test/BKP.json` pelo servidor; se não estiver acessível, abre seletor de arquivo.
- Alternância de tema claro/escuro com preferência salva.

## Como testar
1. Faça uma cópia da pasta atual antes de substituir arquivos.
2. Extraia o ZIP e abra `index.html` em navegador moderno. Para testar o carregamento automático de `test/BKP.json`, rode o projeto em servidor local (por exemplo `python -m http.server 8000`) e acesse `http://localhost:8000`.
3. O modo de edição deste protótipo usa PIN demonstrativo `1234`. Não é autenticação segura; não publique como controle de acesso real.
4. Teste primeiro com backup exportado. A importação pode substituir a lista atual se essa opção for confirmada.

## Limitações desta rodada
- O painel de consulta de sócios e a integração com o backend não foram conectados a esta nova interface nesta rodada.
- A validação foi estática/sintática; ainda é necessário testar no navegador com cópia dos dados reais.
- O carregamento de BKP é acionado pelo menu, não automaticamente ao abrir a página.
