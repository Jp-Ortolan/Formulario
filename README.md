# Configuração do Google Calendar API

## Variáveis de Ambiente

Crie um arquivo `.env` na pasta `server/` com as seguintes variáveis:

```
PORT=3001
GOOGLE_CALENDAR_ID=seu_email@gmail.com
GOOGLE_SERVICE_ACCOUNT_KEY=./credentials.json
```

## Como Obter as Credenciais do Google Calendar

### Passo 1: Criar Projeto no Google Cloud Console

1. Acesse: https://console.cloud.google.com/
2. Clique em "Criar Projeto" ou selecione um projeto existente
3. Dê um nome ao projeto (ex: "Formulario Imobiliaria")
4. Clique em "Criar"

### Passo 2: Habilitar Google Calendar API

1. No menu lateral, vá em "APIs e Serviços" > "Biblioteca"
2. Procure por "Google Calendar API"
3. Clique em "Ativar"

### Passo 3: Criar Service Account

1. Vá em "APIs e Serviços" > "Credenciais"
2. Clique em "Criar Credenciais" > "Conta de serviço"
3. Preencha:
   - Nome: "formulario-imobiliaria"
   - ID: será gerado automaticamente
   - Descrição: "Conta de serviço para criar eventos no calendário"
4. Clique em "Criar e continuar"
5. Na etapa de "Conceder acesso a esta conta de serviço", clique em "Continuar"
6. Clique em "Concluído"

### Passo 4: Criar Chave JSON

1. Na lista de contas de serviço, clique na que você acabou de criar
2. Vá na aba "Chaves"
3. Clique em "Adicionar chave" > "Criar nova chave"
4. Selecione "JSON"
5. Clique em "Criar"
6. O arquivo JSON será baixado automaticamente

### Passo 5: Compartilhar Calendário com Service Account

1. Renomeie o arquivo JSON baixado para `credentials.json`
2. Mova o arquivo para a pasta `server/`
3. Abra o arquivo `credentials.json` e copie o email da conta de serviço (campo `client_email`)
4. Acesse o Google Calendar: https://calendar.google.com/
5. No lado esquerdo, encontre "Meus calendários" e clique nos três pontos ao lado do seu calendário principal
6. Selecione "Configurações e compartilhamento"
7. Role até "Compartilhar com pessoas específicas"
8. Clique em "Adicionar pessoas"
9. Cole o email da conta de serviço (do arquivo JSON)
10. Dê permissão de "Fazer alterações em eventos"
11. Clique em "Enviar"

### Passo 6: Obter o Calendar ID

1. Ainda nas configurações do calendário
2. Role até "Integrar calendário"
3. Copie o "ID do calendário" (geralmente é seu email)
4. Cole no arquivo `.env` na variável `GOOGLE_CALENDAR_ID`

## Instalação e Execução

1. Instale as dependências do backend:
```bash
cd server
npm install
```

2. Certifique-se de que o arquivo `credentials.json` está na pasta `server/`

3. Inicie o servidor:
```bash
npm start
```

Ou em modo desenvolvimento (com auto-reload):
```bash
npm run dev
```

## Teste

Para testar se está funcionando:

```bash
curl http://localhost:3001/api/health
```

Deve retornar: `{"status":"OK","message":"Servidor funcionando"}`

