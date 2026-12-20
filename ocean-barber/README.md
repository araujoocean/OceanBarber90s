# Ocean Barber 90s

Site da barbearia Ocean Barber 90s (Itumbiara - GO). HTML, CSS e JavaScript puros, sem build.

## Como rodar
Abra `index.html` no navegador ou rode `python3 -m http.server` na pasta.

## Estrutura
- `index.html` — estrutura e textos das seções
- `css/styles.css` — estilos e identidade visual
- `js/data.js` — preços, planos, serviços, horários e galeria (edite aqui)
- `js/utils.js` — funções auxiliares (WhatsApp, moeda)
- `js/ui.js` — menu, serviços, planos, galeria e ampliação de fotos
- `js/booking.js` — agendamento online e `bookingApi`
- `images/` — logo, galeria e foto do profissional

## Trocar fotos
Substitua os arquivos em `images/galeria/` e `images/profissional/` mantendo o nome, ou ajuste `gallery` em `js/data.js`. A logo em `images/logo/` não deve ser editada.

## Próximo passo: backend
O agendamento grava só no aparelho do cliente (`localStorage`). Para usar Supabase, reimplemente `list()` e `create()` em `bookingApi`, em `js/booking.js`.
