# 🚀 GUIA RÁPIDO - Configuração do Google Calendar

## ⚠️ IMPORTANTE: Você precisa criar 2 arquivos manualmente

### 📝 Arquivo 1: `.env` (JÁ CRIADO - você só precisa editar)

O arquivo `.env` já foi criado na pasta `server/`. Você só precisa:

1. Abrir o arquivo `server/.env`
2. Substituir `seu_email@gmail.com` pelo seu email do Google Calendar
3. Salvar o arquivo

**Exemplo:**
```
PORT=3001
GOOGLE_CALENDAR_ID=joao.silva@gmail.com
GOOGLE_SERVICE_ACCOUNT_KEY=./credentials.json
```

---

### 📄 Arquivo 2: `credentials.json` (VOCÊ PRECISA BAIXAR DO GOOGLE)

Este arquivo você precisa baixar do Google Cloud Console. Siga estes passos:

#### Passo 1: Acessar Google Cloud Console
1. Vá para: https://console.cloud.google.com/
2. Faça login com sua conta Google

#### Passo 2: Criar ou Selecionar Projeto
1. Clique no menu de projetos (topo da página)
2. Clique em "NOVO PROJETO"
3. Nome: "Formulario Imobiliaria"
4. Clique em "CRIAR"
5. Aguarde e selecione o projeto criado

#### Passo 3: Habilitar Google Calendar API
1. No menu lateral, clique em "APIs e Serviços" > "Biblioteca"
2. Na busca, digite: "Google Calendar API"
3. Clique no resultado "Google Calendar API"
4. Clique no botão "ATIVAR"
5. Aguarde alguns segundos

#### Passo 4: Criar Service Account
1. No menu lateral, vá em "APIs e Serviços" > "Credenciais"
2. Clique em "+ CRIAR CREDENCIAIS" > "Conta de serviço"
3. Preencha:
   - **Nome da conta de serviço**: `formulario-imobiliaria`
   - **ID da conta de serviço**: (deixe o padrão)
   - **Descrição**: `Conta para criar eventos no calendário`
4. Clique em "CRIAR E CONTINUAR"
5. Na próxima tela, clique em "CONTINUAR" (sem adicionar papéis)
6. Clique em "CONCLUÍDO"

#### Passo 5: Baixar Chave JSON
1. Na lista de contas de serviço, clique na que você acabou de criar
2. Vá na aba "CHAVES"
3. Clique em "ADICIONAR CHAVE" > "Criar nova chave"
4. Selecione "JSON"
5. Clique em "CRIAR"
6. **O arquivo será baixado automaticamente!**

#### Passo 6: Mover e Renomear o Arquivo
1. Encontre o arquivo baixado (geralmente na pasta Downloads)
2. O nome será algo como: `formulario-imobiliaria-xxxxx-xxxxx.json`
3. **Renomeie para:** `credentials.json`
4. **Mova para a pasta:** `C:\Users\joaop\Documents\Formulario_Imobiliaria\server\`

#### Passo 7: Compartilhar Calendário
1. Abra o arquivo `credentials.json` (com Notepad ou editor de texto)
2. Procure o campo `"client_email"` (será algo como: `formulario-imobiliaria@projeto.iam.gserviceaccount.com`)
3. **Copie esse email completo**
4. Acesse: https://calendar.google.com/
5. No lado esquerdo, encontre "Meus calendários"
6. Clique nos **três pontos** ao lado do seu calendário principal
7. Clique em "Configurações e compartilhamento"
8. Role até "Compartilhar com pessoas específicas"
9. Clique em "Adicionar pessoas"
10. **Cole o email que você copiou** (do client_email)
11. No menu de permissões, selecione: **"Fazer alterações em eventos"**
12. Clique em "Enviar"

#### Passo 8: Obter Calendar ID
1. Ainda nas configurações do calendário
2. Role até a seção "Integrar calendário"
3. Procure por "ID do calendário"
4. **Copie esse ID** (geralmente é seu email)
5. Cole no arquivo `.env` na variável `GOOGLE_CALENDAR_ID`

---

## ✅ Verificação Final

Após criar os arquivos, verifique se você tem:

```
server/
├── .env                    ✅ (edite com seu email)
├── credentials.json        ✅ (baixe do Google Cloud)
├── server.js
└── package.json
```

---

## 🧪 Testar

1. Abra um terminal na pasta `server/`
2. Execute: `npm install` (se ainda não instalou)
3. Execute: `npm start`
4. Deve aparecer: "🚀 Servidor rodando na porta 3001"

Se aparecer algum erro sobre `credentials.json`, significa que o arquivo não está na pasta correta ou não foi baixado.

---

## ❓ Precisa de Ajuda?

Se tiver problemas:
- Verifique se o arquivo `credentials.json` está na pasta `server/`
- Verifique se o email no `.env` está correto
- Verifique se compartilhou o calendário com o email da Service Account
- Veja os erros no terminal do servidor

