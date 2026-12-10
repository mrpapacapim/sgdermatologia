# Blog Dex SEO

- Blog público: https://www.sgdermatologia.com.br/blog/
- Artigos: https://www.sgdermatologia.com.br/blog/<slug>
- Interface e datas em português.
- Configure `DEX_API_KEY` em Lovable → Project Settings → Secrets. A chave deste projeto já foi salva; `.env.example` contém apenas o nome, sem valor.
- O site lê somente conteúdo publicado no Dex. Não há cadastro local nem endpoint de recebimento.
- Novos artigos ficam disponíveis após publicar no Dex e expirar o cache de cinco minutos. Não é necessário reconstruir o site para cada artigo.
- Cache em memória por instância do servidor: erros temporários mantêm a última resposta boa nessa instância. Após reinício ou em uma nova instância, sem cópia anterior, a página mostra indisponibilidade se o Dex falhar.
- Falhas do Dex: limite de 8 segundos por consulta e nova tentativa só após 30 segundos (ou o `retry-after` do Dex).
- Categoria inexistente ou página além da última responde 404. O blog vazio continua indexável e no sitemap.
- O sitemap consulta todas as páginas de artigos; falhas sem cache retornam 503, nunca XML parcial. `robots.txt` referencia o sitemap no domínio público.
- HTML de artigos é sanitizado no servidor. A chave não é enviada ao navegador.
- Verificação: `bunx vitest run src/test --maxWorkers=2`. Compilação verificada automaticamente pela plataforma.
- O Dex não tinha artigos publicados na verificação; por isso a página real mostra o estado vazio. Renderização com artigo, metadados e 404 também foi verificada com respostas simuladas em testes.
- Publicar o aplicativo é necessário para disponibilizar as novas páginas no domínio público.
