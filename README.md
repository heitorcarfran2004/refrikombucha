# LP: +100 Receitas de Refrigerante Natural de Kombucha (slug kombucha)

**v2, 29/11/2026.** Refeita do zero pelo pedido do Heitor: a página diz direto o que é o produto (regra na memória `pagina-low-ticket-direto-ao-ponto.md`). A v1 ("Troque a fábrica, não o refri") foi descartada.
- **Rodar local:** `node servidor.cjs` → http://localhost:4240 · **Conferir:** `node conferir.cjs`
- **Mecânica:** veio do `funis/pergolados-madeira`: botões com UTMs, back redirect desligado, seletor `pay.wiapy.com`, pixel e UTMify que só ligam com ID real. Os 2 planos seguem o `funis/brincos-micanga` (Essencial R$ 17,90 / Completo R$ 27,90), sem o preço-âncora riscado e sem o relógio que reinicia (prova e escassez inventadas).
- **Visual "refri gelado":** a paleta é a da capa do guia (água-turquesa, turquesa, laranja, amarelo e roxo de uva). Usa ondas de líquido entre as seções e bolhas subindo. As fontes ficam em `fonts/`: Lilita One nos títulos, Nunito no texto e Caveat nas frases do público.

## O que trocar (topo do index.html)
- `window.CHECKOUT.basico` (R$ 17,90) = https://pay.wiapy.com/iUpYvucaxg · `window.CHECKOUT.completo` (R$ 27,90) = https://pay.wiapy.com/mzv3R7iLzm (30/11).
- `window.PIXEL_META_ID` e `window.UTMIFY_ID`: ainda `TROCAR` (index **e** promo.html). 01/12: o Heitor vai usar o rastreamento avançado da CashFlow (código a chegar); NÃO pôr o pixel 1541590387499719 direto, para não duplicar eventos.
- `window.LINK_SAIDA` = `/promo.html` (back redirect). A `promo.html` vende o Básico por R$ 9,90: `window.CHECKOUT_SAIDA` = https://pay.wiapy.com/3I4wZNa37.

## No ar (30/11/2026)
Repo `heitorcarfran2004/refrikombucha` (GitHub), importado na Vercel. Domínio em `.url-no-ar`.
Para subir qualquer mudança: `node scripts/publicar-site.cjs funis/refri-kombucha "o que mudou"` (push = a Vercel publica).

## Seções
Faixa · Hero (tag, headline, sub, mockup, 4 checks, botão) · Pra você que… (8 personas) · Benefícios (6) ·
Não é suco, é refrigerante (5 vídeos curtos + "o segredo tem nome: kombucha") · O que você recebe (lista + carrossel de 6 páginas com zoom) ·
3 bônus com capa · Faixa de acesso imediato · Planos Básico × Completo · Garantia 7 dias · FAQ (8) · Final · barra fixa no celular.

## Imagens (Flow, Nano Banana Pro)
Projeto "Kombucha (landing)" no Flow. Prompts, scripts e todas as versões ficam em `entregaveis/kombucha/landing/flow/`: `prompts/`, `gerados/` e `lote.sh`. Para trocar a versão escolhida, use `converter.sh` (variáveis `GUA=2`, `ABA=2`, `UVA=2`, `B2=2`, `B3=2`).

| Arquivo | O que é |
|---|---|
| `img/mockup.webp` | Capa no tablet e no celular, com garrafas e copo (hero) |
| `img/capa.webp` | Capa do guia (pilha do plano Completo e seção final) |
| `img/paginas/p1..p6.webp` | **Amostras** de página: Coca, Fanta laranja, Sprite, guaraná, abacaxi com hortelã e Fanta uva. O entregável real ainda não existe: as receitas são de exemplo e o Entregador precisa conferir. Coca, Fanta e Sprite são do Bônus 1 (a legenda do carrossel avisa) |
| `img/bonus/b1..b3.webp` | Capas dos 3 bônus |
| `img/og.jpg` | Prévia no WhatsApp (recorte do mockup) |

## Vídeos do processo (`img/processo/`, mp4 mudo em loop, ~100 KB cada)
São trechos de TikTok **de terceiros**, para mostrar o gás. **Trocar por gravação própria (ou Flow) antes de escalar.**
1. `1-sabor`: @pablofigueiredoc, refri natural de laranja (7642330883248229652), 29,5 s a 31,7 s.
2. `2-aperta`: @enzogneto, kombucha de acerola (7190766136076537093), 67,75 s a 70,75 s, cortado para tirar a legenda.
3. `3-geladeira`: @enzogneto, o mesmo vídeo, 43,2 s a 46 s.
4. `4-abre`: @heliarural, refri caseiro de laranja (7494693235286166789), 63,6 s a 67 s.
5. `5-copo`: @heliarural, o mesmo vídeo, 72,8 s a 76 s.

Os brutos e as folhas de quadros ficam em `entregaveis/kombucha/landing/videos/`.

## Falta
- [ ] Aprovação do Heitor.
- [x] Checkouts dos 2 planos e da saída.
- [ ] Pixel e UTMify.
- [ ] O entregável e os 3 bônus de verdade. As páginas do carrossel e as capas são amostras.
- [ ] Vídeos próprios no lugar dos de terceiros.
- [x] `promo.html` (oferta de saída R$ 9,90).
- [x] Publicado (pedido do Heitor em 30/11).
