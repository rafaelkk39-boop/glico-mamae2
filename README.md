# 🤱 GlicoMamãe — PWA

App de controle de diabetes gestacional com notificações reais.

## 📁 Arquivos

```
glico-mamae/
├── index.html      ← App principal
├── sw.js           ← Service Worker (notificações + offline)
├── manifest.json   ← Configuração PWA
├── icon-192.png    ← Ícone do app
├── icon-512.png    ← Ícone do app (grande)
└── README.md       ← Este arquivo
```

---

## 🚀 Como publicar no GitHub Pages (GRATUITO)

### Passo 1 — Criar conta no GitHub
1. Acesse **github.com** e crie uma conta gratuita (se ainda não tiver)

### Passo 2 — Criar repositório
1. Clique em **"New repository"** (botão verde)
2. Nome do repositório: `glico-mamae`
3. Deixe como **Public**
4. Clique em **"Create repository"**

### Passo 3 — Enviar os arquivos
1. Na tela do repositório, clique em **"uploading an existing file"**
2. Arraste **todos os 5 arquivos** de uma vez:
   - `index.html`
   - `sw.js`
   - `manifest.json`
   - `icon-192.png`
   - `icon-512.png`
3. Clique em **"Commit changes"**

### Passo 4 — Ativar GitHub Pages
1. Vá em **Settings** (engrenagem) do repositório
2. No menu lateral, clique em **"Pages"**
3. Em "Source", selecione **"Deploy from a branch"**
4. Branch: **main** / Pasta: **/ (root)**
5. Clique em **Save**
6. Aguarde ~2 minutos

### Passo 5 — Seu app estará em:
```
https://SEU_USUARIO.github.io/glico-mamae/
```

---

## 📱 Instalar como app no celular

### Android (Chrome):
1. Abra o link no Chrome
2. Menu (⋮) → **"Adicionar à tela inicial"**
3. Confirme → o app aparece na tela inicial

### iPhone/iPad (Safari):
1. Abra o link no **Safari** (obrigatório, não Chrome)
2. Toque no botão **Compartilhar** (□↑)
3. Role para baixo → **"Adicionar à Tela de Início"**
4. Confirme

---

## 🔔 Ativar notificações

1. Abra o app instalado
2. Toque no ícone 🔔 no canto superior direito
3. Autorize quando o celular perguntar
4. Configure os lembretes na aba **🔔 Lembretes**

> **Importante para iPhone:** Notificações push em PWA exigem iOS 16.4 ou superior.
> O app precisa estar **instalado** (adicionado à tela inicial) para receber notificações.

---

## 💾 Seus dados

Os dados ficam salvos localmente no celular (localStorage).
Não são enviados a nenhum servidor — total privacidade.
