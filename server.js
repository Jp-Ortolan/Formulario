const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Verificar se o arquivo credentials.json existe
const credentialsPath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY || path.join(__dirname, 'credentials.json');
if (!fs.existsSync(credentialsPath)) {
  console.error('❌ ERRO: Arquivo credentials.json não encontrado!');
  console.error(`   Procurado em: ${credentialsPath}`);
  console.error('   Por favor, siga as instruções em server/GUIA_CONFIGURACAO.md');
}

// Configurar Google Calendar API
let auth;
let calendar;

try {
  auth = new google.auth.GoogleAuth({
    keyFile: credentialsPath,
    scopes: ['https://www.googleapis.com/auth/calendar'],
  });
  calendar = google.calendar({ version: 'v3', auth });
  console.log('✓ Google Calendar API configurada');
} catch (error) {
  console.error('❌ Erro ao configurar Google Calendar API:', error.message);
}

// Rota para criar evento no Google Calendar
app.post('/api/criar-evento', async (req, res) => {
  // Verificar se o calendar está configurado
  if (!calendar) {
    return res.status(500).json({
      success: false,
      error: 'Google Calendar não configurado',
      mensagem: 'Google Calendar não configurado',
      details: 'Verifique se o arquivo credentials.json existe e está correto. Veja server/GUIA_CONFIGURACAO.md'
    });
  }

  try {
    const {
      email,
      categoriaImovel,
      endereco,
      comodos,
      imovelMobiliado,
      ladoNascerSol,
      possuiIluminacaoInterna,
      condominioPermiteFilmagem,
      areasComunsGravadas,
      restricaoDrone,
      enderecoSilenciosoMovimentado,
      pessoasDuranteFilmagem,
      data,
      horario
    } = req.body;

    // Validar dados obrigatórios
    if (!email || !categoriaImovel || !endereco || !data || !horario) {
      return res.status(400).json({
        success: false,
        error: 'Dados obrigatórios faltando',
        mensagem: 'Por favor, preencha todos os campos obrigatórios.'
      });
    }

    // Combinar data e horário
    const dataHora = new Date(`${data}T${horario}`);
    const dataHoraFim = new Date(dataHora.getTime() + 60 * 60 * 1000); // Adicionar 1 hora

    // Criar descrição detalhada com todos os dados
    const descricao = [
      `Email: ${email}`,
      `Categoria do Imóvel: ${categoriaImovel}`,
      `Endereço: ${endereco}`,
      `Cômodos: ${comodos || 'Não informado'}`,
      `Imóvel Mobiliado: ${imovelMobiliado === 'sim' ? 'Sim' : 'Não'}`,
      `Lado em relação ao nascer do sol: ${ladoNascerSol || 'Não informado'}`,
      `Possui Iluminação Interna: ${possuiIluminacaoInterna === 'sim' ? 'Sim' : 'Não'}`,
      `Condomínio Permite Filmagem: ${condominioPermiteFilmagem === 'sim' ? 'Sim' : 'Não'}`,
      areasComunsGravadas ? `Áreas Comuns que Podem ser Gravadas: ${areasComunsGravadas}` : '',
      `Restrição de Drone: ${restricaoDrone === 'sim' ? 'Sim' : 'Não'}`,
      `Endereço: ${enderecoSilenciosoMovimentado || 'Não informado'}`,
      `Pessoas Durante Filmagem: ${pessoasDuranteFilmagem === 'sim' ? 'Sim' : 'Não'}`,
    ].filter(Boolean).join('\n');

    // Criar evento
    const evento = {
      summary: `Filmagem - ${categoriaImovel}`,
      description: descricao,
      start: {
        dateTime: dataHora.toISOString(),
        timeZone: 'America/Sao_Paulo',
      },
      end: {
        dateTime: dataHoraFim.toISOString(),
        timeZone: 'America/Sao_Paulo',
      },
      location: endereco,
      attendees: [
        { email: email }
      ],
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 }, // 1 dia antes
          { method: 'popup', minutes: 30 }, // 30 minutos antes
        ],
      },
    };

    // Criar evento no calendário (na sua agenda)
    const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary';
    const response = await calendar.events.insert({
      calendarId: calendarId,
      resource: evento,
      sendUpdates: 'all', // Enviar notificações para os participantes
    });

    res.json({
      success: true,
      message: 'Agendamento criado com sucesso na sua agenda!',
      eventId: response.data.id,
      htmlLink: response.data.htmlLink,
    });
  } catch (error) {
    console.error('Erro ao criar evento:', error);
    
    let mensagemErro = 'Erro ao criar evento no Google Calendar';
    let detalhes = error.message || 'Erro desconhecido';
    
    // Mensagens de erro mais específicas em português
    if (error.code === 'ENOENT' || error.message.includes('ENOENT')) {
      mensagemErro = 'Arquivo de credenciais não encontrado';
      detalhes = 'Verifique se o arquivo credentials.json existe na pasta server/. Veja server/GUIA_CONFIGURACAO.md';
    } else if (error.message && (error.message.includes('invalid_grant') || error.message.includes('invalid'))) {
      mensagemErro = 'Credenciais inválidas ou expiradas';
      detalhes = 'Verifique suas credenciais do Google Calendar. Baixe um novo arquivo credentials.json';
    } else if (error.message && error.message.includes('insufficient permissions') || error.code === 403) {
      mensagemErro = 'Permissões insuficientes';
      detalhes = 'Verifique se o calendário foi compartilhado com a Service Account. Veja server/GUIA_CONFIGURACAO.md';
    } else if (error.message && (error.message.includes('notFound') || error.code === 404)) {
      mensagemErro = 'Calendário não encontrado';
      detalhes = 'Verifique se o GOOGLE_CALENDAR_ID está correto no arquivo server/.env';
    } else if (error.response && error.response.data) {
      mensagemErro = 'Erro na API do Google Calendar';
      detalhes = error.response.data.error?.message || error.message;
    }
    
    res.status(500).json({
      success: false,
      error: mensagemErro,
      mensagem: mensagemErro,
      details: detalhes
    });
  }
});

// Rota de teste
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Servidor funcionando' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📅 Pronto para criar eventos no Google Calendar!`);
});

