(() => {
  const demo = document.currentScript.hasAttribute('data-demo');
  const endpoint = document.currentScript.dataset.api || '/chat';
  const widget = document.createElement('div');
  widget.innerHTML = `
    <style>
      .web-chat-widget { --chat-edge: 16px; --chat-button: 52px; }
      .web-chat-launch, .web-chat-send { min-height: 44px; padding: 10px 12px; border: 0; border-radius: 10px; background: var(--blue); color: white; font: 500 12px/1.5 var(--display); cursor: pointer; }
      .web-chat-launch { position: fixed; z-index: 11; right: var(--chat-edge); bottom: calc(var(--chat-edge) + env(safe-area-inset-bottom) + var(--chat-keyboard, 0px)); display: grid; place-items: center; padding: 0; width: var(--chat-button); height: var(--chat-button); border-radius: 50%; box-shadow: 0 4px 20px rgb(23 46 80 / .18); }
      .web-chat-launch:hover, .web-chat-send:hover { background: #094382; }
      .web-chat-icon { position: relative; display: block; width: 23px; height: 18px; margin-bottom: 4px; border: 2px solid currentColor; border-radius: 6px; }
      .web-chat-icon::after { content: ''; position: absolute; bottom: -5px; left: 3px; width: 6px; height: 6px; border: solid currentColor; border-width: 0 0 2px 2px; background: var(--blue); transform: skewY(-32deg); }
      .web-chat-launch:hover .web-chat-icon::after { background: #094382; }
      .web-chat-dialog { position: fixed; z-index: 10; inset: auto var(--chat-edge) calc(var(--chat-edge) + var(--chat-button) + 10px + env(safe-area-inset-bottom) + var(--chat-keyboard, 0px)) auto; margin: 0; width: min(360px, calc(100% - 2 * var(--chat-edge))); height: min(440px, calc(var(--chat-viewport, 100dvh) - 2 * var(--chat-edge) - var(--chat-button) - 10px - env(safe-area-inset-bottom))); max-width: none; max-height: none; padding: 0; border: 1px solid var(--line); border-radius: 16px; color: var(--ink); background: white; box-shadow: 0 8px 36px rgb(23 46 80 / .20); }
      .web-chat-dialog[open] { display: grid; grid-template-rows: auto auto minmax(0, 1fr) auto auto; }
      .web-chat-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 4px 12px; background: #f2f5fa; }
      .web-chat-bar h2 { margin: 0; font: 500 14px/1.5 var(--display); }
      .web-chat-close { width: 44px; height: 44px; display: grid; place-items: center; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--blue); font: 26px/1 Arial, sans-serif; cursor: pointer; }
      .web-chat-close:hover { background: #e7effa; }
      .web-chat-demo { margin: 10px 12px 0; color: var(--muted); font-size: 13px; }
      .web-chat-messages { display: flex; flex-direction: column; gap: 10px; padding: 12px; overflow-y: auto; overscroll-behavior: contain; }
      .web-chat-messages p { align-self: flex-start; max-width: 92%; margin: 0; padding: 10px 12px; border-radius: 10px; background: #f2f5fa; font: 14px/1.6 Verdana, Geneva, Arial, sans-serif; white-space: pre-wrap; overflow-wrap: anywhere; }
      .web-chat-messages .web-chat-user { align-self: flex-end; background: #e7effa; }
      .web-chat-messages .web-chat-typing { display: flex; gap: 5px; align-items: center; min-height: 36px; }
      .web-chat-typing span { width: 6px; height: 6px; border-radius: 50%; background: var(--muted); animation: web-chat-dot 1.05s ease-in-out infinite; }
      .web-chat-typing span:nth-child(2) { animation-delay: .14s; }
      .web-chat-typing span:nth-child(3) { animation-delay: .28s; }
      @keyframes web-chat-dot { 0%, 60%, 100% { opacity: .45; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-4px); } }
      @media (prefers-reduced-motion: reduce) { .web-chat-typing span { animation: none; } }
      .web-chat-form { display: flex; gap: 8px; padding: 10px 12px; border-top: 1px solid var(--line); }
      .web-chat-form input { flex: 1; min-width: 0; padding: 10px; border: 1px solid var(--line); border-radius: 8px; font: inherit; font-size: 16px; }
      .web-chat-form input:focus-visible { outline: 2px solid var(--blue); }
      .web-chat-send:disabled { opacity: .6; cursor: wait; }
      .web-chat-status { margin: 0; padding: 0 16px 10px; color: var(--muted); font-size: 13px; }
      .web-chat-status:empty { padding: 0; }
      @media (max-width: 650px) {
        .web-chat-widget { --chat-edge: 12px; }
      }
    </style>
    <button class="web-chat-launch" type="button" aria-label="Спросить Навигатора" aria-haspopup="dialog" aria-controls="web-chat" aria-expanded="false" title="Спросить Навигатора"><span class="web-chat-icon" aria-hidden="true"></span></button>
    <dialog class="web-chat-dialog" id="web-chat" aria-labelledby="web-chat-title">
      <div class="web-chat-bar">
        <h2 id="web-chat-title">Чат с Навигатором</h2>
        <form method="dialog"><button class="web-chat-close" aria-label="Закрыть чат" autofocus><span aria-hidden="true">×</span></button></form>
      </div>
      <p class="web-chat-demo">${demo ? 'Локальное демо. Ответы бота пока не подключены.' : 'Спроси об учёбе или кампусе. Не вводи персональные данные.'}</p>
      <div class="web-chat-messages" role="log" aria-label="Сообщения"></div>
      <form class="web-chat-form">
        <input aria-label="Вопрос Навигатору" placeholder="Напиши вопрос" maxlength="500" required>
        <button class="web-chat-send">Отправить</button>
      </form>
      <p class="web-chat-status" role="status"></p>
    </dialog>`;
  widget.className = 'web-chat-widget';
  document.body.append(widget);

  const dialog = widget.querySelector('dialog');
  const launcher = widget.querySelector('.web-chat-launch');
  const form = widget.querySelector('.web-chat-form');
  const input = form.querySelector('input');
  const button = form.querySelector('button');
  const messages = widget.querySelector('.web-chat-messages');
  const status = widget.querySelector('.web-chat-status');

  function showMessage(text, className = '', before = null) {
    const message = document.createElement('p');
    message.className = className;
    message.textContent = text;
    messages.insertBefore(message, before);
    messages.scrollTop = messages.scrollHeight;
    return message;
  }

  const viewport = window.visualViewport;
  function fitViewport() {
    if (!viewport) return;
    widget.style.setProperty('--chat-viewport', `${viewport.height}px`);
    widget.style.setProperty('--chat-keyboard', `${Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px`);
  }

  const heroChat = document.querySelector('.hero-chat');
  let opener = launcher;
  function openChat(button) {
    if (dialog.open) {
      dialog.querySelector('.web-chat-close').focus({ preventScroll: true });
      return;
    }
    opener = button;
    fitViewport();
    viewport?.addEventListener('resize', fitViewport);
    viewport?.addEventListener('scroll', fitViewport);
    dialog.show();
    launcher.setAttribute('aria-expanded', 'true');
    heroChat?.setAttribute('aria-expanded', 'true');
  }

  if (heroChat) {
    heroChat.setAttribute('aria-expanded', 'false');
    heroChat.addEventListener('click', () => openChat(heroChat));
    heroChat.hidden = false;
  }
  launcher.addEventListener('click', () => {
    if (dialog.open) {
      dialog.close();
      return;
    }
    openChat(launcher);
  });
  widget.addEventListener('keydown', event => {
    if (event.key === 'Escape' && dialog.open) {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    viewport?.removeEventListener('resize', fitViewport);
    viewport?.removeEventListener('scroll', fitViewport);
    widget.style.removeProperty('--chat-keyboard');
    launcher.setAttribute('aria-expanded', 'false');
    heroChat?.setAttribute('aria-expanded', 'false');
    opener.focus({ preventScroll: true });
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message || button.disabled) return;
    button.disabled = true;
    input.readOnly = true;
    status.textContent = '';
    input.value = '';
    const sent = showMessage(message, 'web-chat-user');
    const typing = document.createElement('p');
    typing.className = 'web-chat-typing';
    typing.setAttribute('role', 'status');
    typing.setAttribute('aria-label', 'Навигатор печатает');
    typing.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';
    messages.append(typing);
    messages.scrollTop = messages.scrollHeight;
    let delivered = false;
    try {
      const response = await fetch(endpoint, {
        credentials: 'omit',
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }), signal: AbortSignal.timeout(40_000)
      });
      const data = await response.json();
      if (!response.ok) {
        status.textContent = data.error || 'Не удалось отправить вопрос.';
        return;
      }
      if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('Empty answer');
      showMessage(data.answer, '', typing);
      delivered = true;
    } catch {
      status.textContent = 'Связь прервалась. Попробуй отправить вопрос ещё раз.';
    } finally {
      typing.remove();
      if (!delivered) {
        sent.remove();
        input.value = message;
      }
      messages.scrollTop = messages.scrollHeight;
      button.disabled = false;
      input.readOnly = false;
      if (dialog.open) input.focus();
    }
  });
})();
