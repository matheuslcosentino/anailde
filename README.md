# Anailde Almeida — Terapia Integrativa — Landing page

Site estático (HTML + CSS + JS, sem build) com foco em terapia online, por videochamada, e menção ao atendimento presencial.
Bibliotecas via CDN: GSAP 3.13 + ScrollTrigger e Lenis 1.3.

## Visualizar

Dê dois cliques em `index.html`, ou rode o comando abaixo e acesse `http://localhost:5570`.

```bash
python -m http.server 5570
```

Para ver com animações num PC que está com "efeitos de animação" desligados, use `index.html?animacoes=on`.
A fita com os temas roda sempre, como letreiro, e pausa ao passar o mouse.

## Editar

Tudo fica em `assets/js/config.js`:

- **`contact`:** WhatsApp, Instagram e TikTok.
- **`messages`:** mensagens prontas do WhatsApp (geral, presencial e "me identifiquei com…").
- **`themes`:** os 9 cards de "Você se identifica?". Cada card abre o WhatsApp já dizendo o tema.
- **`reflections`:** as 3 imagens de reflexão (de `assets/img/reflexoes/`).
- **`faq`:** perguntas e respostas (geram também o FAQPage para o Google).

O botão "Respire comigo" no topo é um exercício de 1 minuto (4 s inspirando, 4 s expirando).

## Fontes (conferidas em 02/12/2026)

- **Instagram @anaildealmeida.terapia:** bio (terapeuta integrativa cristã; transformação emocional, identidade e propósito), WhatsApp (47) 98901-0910, TikTok @terapiaintegrativa54, foto, foto da sessão online e posts de reflexão.
- **Post "Cada dor emocional merece ser ouvida":** os 9 temas, "especialista no universo emocional feminino", "atendimentos presenciais e online com acolhimento e sigilo" e "Quando uma mulher se cura, gerações se curam".

## O que falta confirmar

1. **Endereço do atendimento presencial:** não aparece no Instagram. Hoje o site diz para combinar pelo WhatsApp. Se houver endereço, dá para incluir com mapa.
2. **Valores e horários:** não aparecem no Instagram. O FAQ manda perguntar pelo WhatsApp.
3. **Domínio:** troque `https://SEU-DOMINIO.com.br` pelo domínio real em `index.html`, `robots.txt` e `sitemap.xml`. No `index.html`, descomente também `canonical` e `og:url`. Sem domínio real, o WhatsApp não mostra a imagem de prévia.

## Cuidados

- A foto da sessão online foi recortada para mostrar só a Anailde; a cliente da chamada não aparece.
- O rodapé avisa que a terapia integrativa não substitui acompanhamento médico ou psicológico e traz o CVV (188) para situações de crise.

Envie tudo para a hospedagem, exceto `_originais/` e `.claude/`.
