# INNER — rotina diária de social + métricas

Projeto: INNER (quizzes) — site https://ogrownt.vercel.app, quiz principal /love.
Contas deste projeto (e SOMENTE estas — nunca usar/misturar a REFUGIO ou outras contas do Neto):
- Instagram: **@inner.quiz** ("INNER · Quizzes"), conta de criador.
- Pinterest: **Your Love Pattern | Relationship Quizzes** (@yourlovepattern), quadro "Love Pattern Quiz | Relationships".
- YouTube: **INNER · Quizzes** (@inner.quizzes), na conta ogrowncontact@gmail.com. Nunca postar no canal OGzen (@OGzen10), que fica na mesma conta.

## 1. Post do dia (Instagram)
1. Abra `schedule.json`, pegue a entrada com `date` = hoje (Europe/Madrid) e `status` diferente de `posted`.
2. No Chrome do Neto (Claude in Chrome), abra instagram.com e **confirme que a conta logada é inner.quiz**. Se for outra conta (ex.: refugio_ogshop) ou estiver deslogado: NÃO poste; avise o Neto.
3. Create → Post → envie os arquivos (`file_upload`, caminhos absolutos desta pasta). Reel: recorte 9:16. Carrossel: selecione as 10 imagens em ordem, recorte 4:5.
4. Cole a legenda (`caption`) e publique. Depois marque a entrada como `posted` no `schedule.json`, faça commit e push no repo (`marketing: posted <date>`).
5. Pinterest: se em br.pinterest.com/settings/claim o Instagram já estiver ligado (auto-publish), não faça nada. Se não estiver, publique o mesmo conteúdo como Pin (imagem/vídeo) no quadro do projeto, com título curto, descrição e o `link` da entrada.

## 1b. YouTube Shorts
Só para entradas do dia que tenham o campo `youtube` com `status` diferente de `posted` (Reels em ES e EN; carrossel não vai para o YouTube).
1. Abra youtube.com/channel_switcher e escolha **INNER · Quizzes**. O canal ativo costuma ser o OGzen: só continue se o YouTube Studio mostrar INNER · Quizzes.
2. Veja se o vídeo já não está no canal; se estiver, não repita.
3. Create → Upload videos → envie o mesmo mp4 do Reel. Use `youtube.title` e `youtube.description`. Público: "No, it's not made for kids". Visibilidade: Public.
4. Confira se apareceu na lista de conteúdo e marque `youtube.status` como `posted` (commit e push).
5. Se pedir senha, código ou verificação, pare só esta parte e avise o Neto. Falha no YouTube não impede o post do Instagram, nem o contrário.
6. No fim, volte para o canal que estava ativo antes.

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

## Regras
- Nunca digitar senhas/códigos; se pedir login, avise o Neto.
- Gastar dinheiro (anúncios, ferramentas pagas) só com OK explícito.
- Relatório final pro Neto em português do Brasil, curto, bom pra ser lido em voz alta.

## Música dos vídeos (pedido do Neto, 25/12/2026)
Cada vídeo novo leva uma trilha própria e suave, sem bateria: `python3 scripts/soft_music.py VIDEO.mp4 piano|guitar|celesta NÚMERO`. Nunca repetir instrumento + número já usado, e alternar o instrumento de um dia para o outro.
Usados: guitar 5 26 32 41, celesta 10 29 38, piano 7 23 35 44.

## Vídeos de ciúmes (YouTube, já programados no próprio YouTube: não repostar)
- es-7-celos-una-foto: publicado 25/12 — youtube.com/shorts/_9SUNiKamfA
- es-5-celos-borrador: 26/12 13:00 — youtube.com/shorts/6p7nY_ah7rg
- es-6-celos-like: 27/12 13:00 — youtube.com/shorts/rFnlp7wGoOQ
Pinterest: 1º publicado 25/12 (pin 243757398582962827); 2º e 3º programados no Pinterest para 26/12 e 27/12 às 12:00.
Instagram: 1º publicado 25/12; 2º e 3º na `schedule.json` (26/12 e 27/12, campo `only: instagram` = não postar em YouTube nem Pinterest).
Bio: quem chega em /love pelo link da bio vê no topo um botão para o Test de celos.

## Pinterest (desde 25/12/2026)
A ligação automática com o Instagram caiu com o bloqueio da conta: em settings/claim aparece "Reconnect". Enquanto aparecer, trate como NÃO ligado e publique o pin direto, com o `link` da entrada. Marque "AI-Modified" nos vídeos feitos por nós.

## Programação nativa (desde 25/12/2026): NÃO POSTAR PELA ROTINA
O Neto ligou a @inner.quiz ao Meta Business Suite (portfólio Neto). De 26/12 a 01/01 os 3 posts por dia (13:00 carrossel, 18:58 Reel, 21:30 imagem) já estão programados lá, em `semana-2026-12-26/programado.json`. Como `schedule.json` não tem entradas nesses dias, a rotina não posta nada: só confere se saíram, responde comentários e registra métricas.
- Só espanhol nesta conta. Os posts em inglês e português estão em `guardados-en-pt.json`, sem data.
- No Business Suite, a página do Facebook "ogrow_neto" aparece marcada junto: desmarcar sempre, postar só no Instagram.
- Nunca clicar em "Turbinar" (anúncio pago).
- YouTube: um Short por dia às 13:00 de 26/12 a 01/01, já programados no YouTube Studio. Pinterest: três pins por dia (10:00, 12:00, 20:30), já programados. Não repetir nenhum.
- Sobram para a semana seguinte: es-9-tenemos-que-hablar e es-10-despues-de-discutir (reels/), ainda sem legenda aprovada.

## Temporada 1, Lola e Dani (2 a 15 de janeiro de 2027)
- Tudo em `temporada-1/`: por dia, carrossel, enquete, vídeo de mensagens e `plan.json` com legendas. **APROVADO em 25/12 e PROGRAMADO direto nas redes: a rotina NÃO deve repostar.** Instagram: 42 posts (10:30 carrossel, 14:00 mensagens, 17:30 enquete). Pinterest: 28 pins (12:00 mensagens, 20:30 enquete). YouTube: 9 de 14 vídeos de mensagens programados (dias 2 a 10); faltam os dias 11 a 15, às 14:00, por limite diário de envio atingido em 26/12. Conferir a lista do Studio antes de enviar, para não duplicar.
- Capítulos animados com voz são feitos no Muse (conversa "Create INNER couple animation video"), arquivos `inner-cNN-...-15s`. Os 14 estão prontos; falta o dono ligar o Google Drive no Muse para trazê-los e programar às 21:00.
- Refazer imagens: `scripts/season1.py`; legendas e roteiros: `scripts/season1_plan.py`; desenhos: `scripts/cast.py`.

## Atrair público: conferir antes de publicar ou programar (pedido do Neto, 26/12/2026)
Vale para posts novos. Não mexer sozinho no que já está programado.
1. Gancho no primeiro segundo e na primeira linha da legenda: uma situação concreta de casal, não uma frase genérica.
2. Um pedido só por post: comentar A/B/C/D, ou marcar alguém, ou salvar.
3. Palavras que as pessoas buscam no título e na descrição, principalmente no Pinterest (ex.: "test de pareja", "celos en la pareja").
4. História em capítulos: dizer o número do capítulo e terminar com o que vem amanhã.
5. Não repetir o mesmo vídeo ou imagem na mesma rede.
6. Depois de publicar, responder os comentários novos.
7. Comparar por formato (vídeo, carrossel, enquete) e fazer mais do que rende. Nada de seguidores comprados, troca de curtidas ou comentários em massa.
