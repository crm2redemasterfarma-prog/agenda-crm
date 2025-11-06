# Agenda CRM (PWA) - Pronto para GitHub Pages

Este pacote contém um PWA (Agenda CRM) com:
- Eventos recorrentes (diário, semanal, mensal)
- Notificações em background via Service Worker (quando suportado)
- Tema claro/escuro com alternância
- Armazenamento local em IndexedDB (eventos permanecem editáveis)

## Conteúdo
- `index.html` - app principal
- `manifest.json` - metadados PWA
- `service-worker.js` - Service Worker para cache e notificações
- `assets/` - ícones

## Como publicar no GitHub Pages
1. Crie um repositório no GitHub (público ou privado).
2. Faça upload dos arquivos desta pasta (`index.html`, `manifest.json`, `service-worker.js`, `assets/`).
   - Você pode arrastar e soltar no GitHub web ou clonar o repo e dar `git push`.
3. No GitHub: `Settings` -> `Pages` -> selecione branch `main` (ou `gh-pages`) e clique em `Save`.
4. Aguarde alguns segundos e abra o link fornecido pelo GitHub Pages (https://<seu-usuario>.github.io/<repo>/).
5. Abra o site no Chrome/Edge e use o menu do navegador para **Instalar** (ou o botão aparecerá na barra de endereço).

**Observações importantes:**
- O Service Worker e notificações em background têm melhor suporte em Chrome/Edge. Em outros navegadores, pode haver limitações.
- Se você negar notificações no navegador, será necessário reativar manualmente nas configurações do site do navegador.
- Os eventos ficam no IndexedDB do navegador; se quiser sincronizar entre dispositivos, podemos integrar com Firebase ou outro backend.

---
Se quiser, eu já crio um repositório público no GitHub e subo estes arquivos para você testar via HTTPS. Responda **sim** se deseja que eu publique agora (fornecerei instruções ou link).