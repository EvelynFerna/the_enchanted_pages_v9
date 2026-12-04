THE ENCHANTED PAGES — 4.0 | Edição Livro Encantado

ABRIR NO WINDOWS
1. Extraia todo o ZIP para uma pasta (não abra somente o HTML dentro do ZIP).
2. Abra index.html no Chrome ou Edge. Se preferir, abra a pasta inteira no VS Code e utilize Live Server (se instalado).
3. Toque no selo da carta e explore o mapa. Não é necessário instalar Node.js, banco de dados ou dependências.

PERSONALIZAR
- messages.js: nome/destinatário, cartas, frases do espelho, livros, velas, estrelas, memórias, postais, missões e correio de coruja. Edite o texto entre aspas. Use \n para um novo parágrafo. Mantenha a quantidade e a ordem dos itens das listas para que coincidam com o desenho das cenas.
- style.css: aparência, cores, papel, animações.
- script.js: navegação e interações.
- assets/: ilustrações e textura originais, sem imagens pessoais nem arquivos externos.

PUBLICAR
O projeto é estático. Pode ser publicado no GitHub Pages ou outra hospedagem estática. Coloque index.html, style.css, script.js, messages.js e a pasta assets na raiz do repositório. No GitHub, em Settings > Pages, escolha a opção de publicar a partir de uma branch, main e / (root). Depois de publicar, use o endereço mostrado na seção Pages. Um site publicado publicamente pode ser acessado por outras pessoas: não inclua dados pessoais sensíveis, fotos privadas nem mensagens que precisem de controle de acesso.

PRIVACIDADE E PROGRESSO
As descobertas, missões e o desejo opcional ficam no localStorage do navegador, quando disponível; não são enviados a servidor. Não sincronizam entre aparelhos e podem desaparecer se os dados do site forem limpos. Quem usa o mesmo perfil do navegador pode acessá-los. Para reiniciar, limpe os dados locais do site (chave enchanted-v4). Nenhuma conta necessária. A música original gerada por Web Audio começa apenas por clique.

TESTES
JavaScript validado com node --check. Interações verificadas em Chromium em uma montagem de teste com arquivos incorporados e armazenamento simulado, em tela desktop e móvel. A navegação local direta foi bloqueada pelo ambiente de teste, portanto a hospedagem e o armazenamento real após recarregar ainda precisam ser confirmados em seu navegador.
