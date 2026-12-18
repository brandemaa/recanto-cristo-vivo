# Guia de Atualização — Portal Recanto Cristo Vivo

Este guia foi pensado para que o time de design e conteúdo possa atualizar fotos, logos, links de pagamento, notícias e PDFs sem complicação.

---

## 1. Substituir Fotos Editadas (Lightroom / Photoshop)

Basta exportar suas fotos tratadas em **JPG (sRGB, qualidade ~80-85%)** com exatamente o mesmo nome abaixo e colar na pasta `public/images/fotos/`:

| Arquivo em `public/images/fotos/` | Onde aparece | Proporção recomendada |
| --- | --- | --- |
| `hero-criancas.jpg` | Banner principal da Home | Horizontal `4:3` ou `16:10` (~1600px) |
| `menina-correndo.jpg` | Detalhe flutuante do Hero | Horizontal `4:3` (~1000px) |
| `alimentacao-refeitorio.jpg` | Card e página de Projetos (Alimentação) | Horizontal `4:3` (~1400px) |
| `alimentacao-entrega.jpg` | Galeria Quem Somos | Horizontal `4:3` (~1400px) |
| `pedagogico-sala.jpg` | Card Projetos (Pedagógico) e Galeria | Horizontal `4:3` (~1400px) |
| `esporte-time.jpg` | Card Projetos (Esportes) | Horizontal `4:3` (~1400px) |
| `esporte-futebol.jpg` | Galeria Quem Somos | Horizontal `4:3` (~1400px) |
| `recreacao-parquinho.jpg` | Card Projetos (Recreação) | Horizontal `4:3` (~1400px) |
| `recreacao-brinquedo.jpg` | Galeria Quem Somos | Horizontal `4:3` (~1400px) |
| `convivencia-sorrisos.jpg` | Card Valores & Quem Somos | Horizontal `4:3` (~1400px) |
| `convivencia-roda.jpg` | Galeria Quem Somos | Horizontal `4:3` (~1400px) |
| `espaco-patio.jpg` | Card Recanto da Comunidade e Galeria | Horizontal `4:3` (~1400px) |

---

## 2. Logos Vetoriais / PNG Transparente

As logos estão em `public/brand/` (já geradas com fundo transparente a partir da IDV oficial):
- `logo-horizontal.png` (Cabeçalho)
- `logo-horizontal-negativa.png` (Rodapé azul `#1F458C`)
- `logo-vertical.png` (Página Quem Somos)
- `icone-coracao.png` e `src/app/icon.png` (Ícone / Favicon)

Se quiser substituir por versões exportadas direto do Illustrator, mantenha os mesmos nomes em `public/brand/`.

---

## 3. Links de Assinatura ("Amigo da Criança") e Dados da ONG

Abra `src/data/siteConfig.ts`:
- Em `sponsorshipPlans`, preencha o campo `gatewayUrl` de cada plano (`R$ 30`, `R$ 60`, `R$ 100`) com o link do Asaas, Mercado Pago ou PagSeguro assim que forem criados. Enquanto estiver `""`, o site direciona automaticamente para WhatsApp + PIX recorrente.
- Endereço, telefones, WhatsApp, CNPJ/PIX e números de impacto também ficam todos centralizados em `src/data/siteConfig.ts`.

---

## 4. Publicar Notícias, Eventos e PDFs de Transparência

- **Notícias e Eventos:** Adicione novos itens no topo do array `newsArticles` em `src/data/news.ts` e salve a imagem de capa em `public/images/eventos/`.
- **PDFs de Transparência:** Coloque os arquivos `.pdf` dentro de `public/docs/` e atualize o campo `fileUrl` em `src/data/transparency.ts` (ex: `fileUrl: "/docs/balanco-2025.pdf"`).
- **Equipe e Conselho (`/equipe`):** Edite os integrantes, cargos e fotos em `src/data/team.ts`. Salve as fotos oficiais quadradas ou verticais em `public/images/equipe/` com os nomes abaixo e preencha o campo `photoUrl` de cada membro:

| Integrante | Cargo | Arquivo em `public/images/equipe/` |
| --- | --- | --- |
| Alenio Silva Campos | Diretor Geral | `alenio-silva-campos.jpg` |
| Edilson Divino do Nascimento | Diretor Executivo | `edilson-divino-do-nascimento.jpg` |
| Tiago de Souza Lima Mendes | Secretário Executivo | `tiago-de-souza-lima-mendes.jpg` |
| Fernanda Cristina Rodrigues dos Santos | 1ª Tesoureira | `fernanda-cristina-rodrigues-dos-santos.jpg` |
| Cleiton Geraldo Felipe | 2º Tesoureiro | `cleiton-geraldo-felipe.jpg` |
| Leandro Tavares Leles Ferreira | Conselho Consultivo | `leandro-tavares-leles-ferreira.jpg` |
| Warlen Augusto | Conselho Fiscal | `warlen-augusto.jpg` |
| José de Souza Lima Júnior | Conselho Fiscal | `jose-de-souza-lima-junior.jpg` |
- **Financiadores, Parceiros e Apoiadores:** Edite os itens em `src/data/partners.ts` (campo opcional `logoUrl` para logotipos salvos em `public/images/parceiros/`).

---

## 5. Envio Automático de Formulários por E-mail

1. Duplique `.env.example` para `.env.local` na raiz de `Site/`.
2. Preencha `RESEND_API_KEY` (chave gratuita em resend.com) e `CONTACT_TO_EMAIL`.
3. Mesmo sem `RESEND_API_KEY`, os formulários validam os dados e oferecem envio direto formatado para o WhatsApp oficial da instituição.
