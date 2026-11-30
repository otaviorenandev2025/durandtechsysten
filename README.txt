DURAND V6 — atualização da V5.2
1. Exporte backup JSON no painel V5.2. Guarde também os arquivos antigos.
2. No mesmo projeto Supabase, execute migracao-v6.sql no SQL Editor. Não execute o SQL de instalação da V5 novamente.
3. Em Authentication > URL Configuration, autorize a URL HTTPS do site para recuperação de senha.
4. Substitua os arquivos do site pelos desta pasta. Teste login, cadastro, edição, Pix e chat com dados fictícios. Não use a V5 simultaneamente, pois ela grava snapshots completos.
5. Chat: administrador informa o e-mail de um cliente cadastrado; cliente entra no portal. Atualização a cada cinco segundos.
6. Recibo: cobranças marcadas Recebido. PDF via impressão do navegador.
7. Configurações: dados da empresa para documentos. Backup manual; chat não integra o backup JSON.
8. A migração mantém o workspace JSON e adiciona mesclagem por registro e tabela de chat. Não é migração completa para tabelas por módulo. Em conflito, exporte backup e recarregue antes de editar novamente.
9. JavaScript validado por sintaxe; SQL e integração online ainda precisam de testes. Não há confirmação bancária automática.
