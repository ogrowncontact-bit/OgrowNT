# INNER — rotina diária de social + métricas

Projeto: INNER (quizzes) — site https://ogrownt.vercel.app, quiz principal /love.
Contas deste projeto (e SOMENTE estas — nunca usar/misturar a REFUGIO ou outras contas do Neto):
- Instagram: **@inner.quiz** ("INNER · Quizzes"), conta de criador.
- Pinterest: **Your Love Pattern | Relationship Quizzes** (@yourlovepattern), quadro "Love Pattern Quiz | Relationships".

## 1. Post do dia (Instagram)
1. Abra `schedule.json`, pegue a entrada com `date` = hoje (Europe/Madrid) e `status` diferente de `posted`.
2. No Chrome do Neto (Claude in Chrome), abra instagram.com e **confirme que a conta logada é inner.quiz**. Se for outra conta (ex.: refugio_ogshop) ou estiver deslogado: NÃO poste; avise o Neto.
3. Create → Post → envie os arquivos (`file_upload`, caminhos absolutos desta pasta). Reel: recorte 9:16. Carrossel: selecione as 10 imagens em ordem, recorte 4:5.
4. Cole a legenda (`caption`) e publique. Depois marque a entrada como `posted` no `schedule.json`, faça commit e push no repo (`marketing: posted <date>`).
5. Pinterest: se em br.pinterest.com/settings/claim o Instagram já estiver ligado (auto-publish), não faça nada. Se não estiver, publique o mesmo conteúdo como Pin (imagem/vídeo) no quadro do projeto, com título curto, descrição e o `link` da entrada.

## 2. Comentários
Responda comentários novos em @inner.quiz (no máximo ~15/dia, nada automático em massa):
- Quem comentar uma letra (A/B/C/D) no Reel de pergunta: explique em 1 frase o que aquela reação costuma indicar e convide pro quiz (link na bio).
- Nunca prometa diagnóstico; tom leve, no idioma do comentário.

## 3. Métricas (comparar com dias anteriores)
- Instagram: alcance, views, curtidas, comentários, salvamentos, compartilhamentos, seguidores, visitas ao perfil e toques no link (Professional dashboard / insights).
- Pinterest: impressões, cliques no link, salvamentos por pin (br.pinterest.com/business/analytics).
- Site: /admin (Analytics / Funnel) — sessões, início do quiz, conclusão, paywall, checkout, compras, receita, por idioma e origem.
- Registre um resumo diário em `metrics-log.md` (data + números principais) e faça commit.

## 4. Melhorar o funil
Com os números, identifique ONDE está o maior vazamento (alcance → clique → início do quiz → conclusão → paywall → compra) e proponha até 3 melhorias concretas (gancho, criativo, legenda, página, preço/oferta). Mudanças pequenas de texto/criativo podem ser preparadas; mudanças de código, preço ou gasto de dinheiro só com OK do Neto.

## Links
Todo link de divulgação abre direto na primeira pergunta do quiz ligado ao post: `https://ogrownt.vercel.app/<quiz>/start?lang=<pt|es|en>&utm_source=<instagram|pinterest>`.
Nunca divulgue a página inicial nem a lista de quizzes.

## Regras
- Nunca digitar senhas/códigos; se pedir login, avise o Neto.
- Gastar dinheiro (anúncios, ferramentas pagas) só com OK explícito.
- Relatório final pro Neto em português do Brasil, curto, bom pra ser lido em voz alta.
