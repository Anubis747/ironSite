/**
 * Todo o texto do site em PT-BR e EN.
 * PT-BR é o idioma principal; EN existe para visitantes de fora e para
 * a revisão das lojas. Mantenha os dois lados iguais em estrutura.
 */

export const pt = {
  meta: {
    title: 'IronLynk — Treino, dieta e evolução no mesmo app',
    description:
      'App que liga aluno, personal trainer e nutricionista. Treino guiado, plano alimentar, avaliação física com bioimpedância e evolução em gráfico.',
  },

  nav: {
    links: [
      { href: '#como-funciona', label: 'Como funciona' },
      { href: '#diferenciais', label: 'Diferenciais' },
      { href: '#para-quem', label: 'Para quem é' },
      { href: '#planos', label: 'Planos' },
      { href: '#faq', label: 'Dúvidas' },
    ],
    cta: 'Entrar na lista',
  },

  hero: {
    eyebrow: 'Aluno · Personal Trainer · Nutricionista',
    title: 'Treino, dieta e evolução.',
    titleAccent: 'No mesmo app.',
    subtitle:
      'O IronLynk junta quem treina, quem monta o treino e quem monta a dieta num lugar só. Sem planilha perdida no WhatsApp, sem PDF que ninguém abre, sem achismo na hora de medir resultado.',
    formLabel: 'Avisamos você no dia do lançamento:',
    storeSoon: 'Em breve para',
    stores: ['App Store', 'Google Play'],
    note: 'Também roda no navegador, com a mesma conta.',
  },

  waitlist: {
    placeholder: 'Seu melhor e-mail',
    button: 'Quero ser avisado',
    sending: 'Enviando...',
    successTitle: 'Pronto.',
    successText: 'Você entrou na lista. Avisamos no dia do lançamento.',
    errorInvalid: 'E-mail inválido. Confere e tenta de novo.',
    errorRate: 'Muitas tentativas. Tenta daqui a pouco.',
    errorNetwork: 'Deu problema na conexão. Tenta de novo.',
    privacy: 'Só o aviso de lançamento. Sem spam, sem repassar seu e-mail.',
  },

  problem: {
    kicker: 'O problema',
    title: 'Hoje sua rotina mora em cinco lugares diferentes',
    items: [
      'O treino chega em PDF e some no meio da conversa na terceira semana.',
      'A dieta vem em Word. Você lembra do café da manhã e improvisa o resto do dia.',
      'A avaliação física fica numa ficha de papel que ninguém compara com a de três meses atrás.',
      'Seu personal não sabe o que o nutricionista passou. E o nutricionista não sabe como está o treino.',
      'No fim do mês, ninguém consegue provar se você evoluiu. Todo mundo "acha".',
    ],
    close: 'Dá pra trabalhar assim. Só não dá pra evoluir assim.',
  },

  how: {
    kicker: 'Como funciona',
    title: 'Três passos e você está treinando',
    steps: [
      {
        n: '01',
        title: 'Vincule',
        text: 'Seu personal te passa um código. Você digita uma vez e o treino cai no seu app. Com o nutricionista funciona igual.',
      },
      {
        n: '02',
        title: 'Treine e registre',
        text: 'Série, repetição, carga e descanso na tela, com GIF e instruções de cada exercício. O app cronometra o descanso e guarda tudo que você levantou.',
      },
      {
        n: '03',
        title: 'Veja a evolução',
        text: 'Peso, medidas, percentual de gordura e massa muscular viram gráfico. Você para de depender da memória e da balança da academia.',
      },
    ],
  },

  differentials: {
    kicker: 'Diferenciais',
    title: 'O que o IronLynk faz e os outros não fazem junto',
    items: [
      {
        title: 'Seu personal e seu nutricionista finalmente se falam',
        text: 'Se você liberar, o personal vê sua dieta, o nutricionista vê seu treino e os dois conversam entre si dentro do app. O compartilhamento é um botão no seu perfil: liga e desliga quando quiser.',
        tag: 'Você no controle',
      },
      {
        title: 'Profissional verificado antes de aparecer',
        text: 'Toda conta de personal e nutricionista passa por verificação. Enquanto não for verificada, não aparece na busca e nenhum aluno consegue se vincular a ela.',
        tag: 'Confiança',
      },
      {
        title: 'Avaliação física completa, não só o peso',
        text: 'Percentual de gordura, massa muscular, massa esquelética, água, proteína e taxa metabólica basal. Mais 14 circunferências, com braço, perna e panturrilha medidos de cada lado. Sai em PDF com a marca do profissional.',
        tag: 'Bioimpedância',
      },
      {
        title: 'O que acontece entre um treino e outro',
        text: 'Registro diário em 30 segundos: tipo do dia, adesão à dieta, energia e sono. Seu profissional para de adivinhar como foi a sua semana e ajusta com base no que aconteceu de verdade.',
        tag: 'Meu Dia',
      },
    ],
  },

  audiences: {
    kicker: 'Para quem é',
    title: 'Um app, três pontos de vista',
    tabs: [
      {
        id: 'aluno',
        label: 'Para quem treina',
        headline: 'Você abre o app e sabe exatamente o que fazer hoje',
        items: [
          'Treino do dia com séries, repetições, carga e timer de descanso rodando sozinho.',
          'GIF e passo a passo em cada exercício. Acabou o "acho que é assim".',
          'Resumo no fim da sessão: volume total levantado, duração e séries concluídas.',
          'Plano alimentar por refeição, do café da manhã à ceia, com as observações do nutricionista.',
          'Gráfico de evolução de peso, medidas e composição corporal.',
          'Meu Dia: energia, sono e adesão à dieta em meio minuto.',
          'Chat direto com seu personal e seu nutricionista.',
          'Agenda: marque sessão e consulta pelo app, sem ficar negociando horário por mensagem.',
          'Sem profissional ainda? Monte seu próprio treino e registre do mesmo jeito.',
        ],
      },
      {
        id: 'personal',
        label: 'Para o personal',
        headline: 'Menos tempo montando planilha, mais tempo treinando gente',
        items: [
          'Monte o treino em fases — aquecimento, principal, finalização — com séries, repetições, carga e descanso.',
          'Biblioteca de exercícios com GIF e instruções. Faltou algum? Cadastre o seu.',
          'Duplique o treino de um aluno para outro em dois toques e ajuste o que mudar.',
          'Anamnese digital: o aluno preenche, você revisa e libera. Sem papel, sem retrabalho.',
          'Avaliação física completa com bioimpedância e circunferências, exportada em PDF com a sua logo.',
          'Painel de alunos: quem treinou, quanto levantou, quem está sumido há uma semana.',
          'Agenda com a sua disponibilidade, confirmação de horário e lembrete 24h antes.',
          'Código de convite: o aluno entra sozinho e já aparece vinculado a você.',
          'Perfil no marketplace: apareça para quem procura personal na sua cidade.',
        ],
      },
      {
        id: 'nutricionista',
        label: 'Para o nutricionista',
        headline: 'Você entrega o plano e enxerga o que o paciente fez com ele',
        items: [
          'Plano alimentar por refeição, com descrição, quantidades e observações.',
          'Rascunho e publicação: o paciente só vê quando você decidir publicar.',
          'PDF do plano com a sua marca, pronto para mandar ou imprimir.',
          'Anamnese nutricional digital, preenchida pelo paciente e revisada por você.',
          'Adesão à dieta no registro diário: seguiu 100%, seguiu em parte ou não seguiu — e o que comeu fora.',
          'Medidas e composição corporal no mesmo lugar do plano.',
          'Agenda de consultas com confirmação e lembrete automático.',
          'Perfil no marketplace com bio, especialidades e redes sociais.',
        ],
      },
    ],
  },

  marketplace: {
    kicker: 'Marketplace',
    title: 'Ainda não tem profissional? Acha um aqui dentro.',
    text: 'Busque personal trainer e nutricionista por cidade ou por "perto de mim". Veja bio, especialidades e se atende presencial, online ou híbrido. Converse pelo chat antes de fechar qualquer coisa.',
    proTitle: 'Para quem atende',
    proText: 'Seu perfil vira vitrine dentro do app que seus alunos já usam: bio, especialidades, redes sociais, contador de visualizações e curtidas. Você aparece só se quiser — é um botão no seu perfil.',
    bullets: [
      'Busca por cidade ou proximidade',
      'Presencial, online ou híbrido',
      'Conversa antes de contratar',
      'Só profissional verificado',
    ],
  },

  plans: {
    kicker: 'Planos',
    badge: 'Rascunho — ainda em definição',
    title: 'Grátis para treinar. Pro para quem atende.',
    subtitle:
      'Os limites e o preço ainda não estão fechados. A tabela abaixo é a direção que estamos seguindo, não uma promessa. Quem entrar na lista de espera é consultado antes da gente bater o martelo.',
    freeName: 'Grátis',
    freeTag: 'Para quem treina',
    proName: 'Pro',
    proTag: 'Para quem atende alunos',
    yes: 'Incluído',
    no: 'Não incluído',
    rows: [
      { label: 'Treino guiado, execução e histórico', free: true, pro: true },
      { label: 'Plano alimentar e registro diário', free: true, pro: true },
      { label: 'Chat com seu profissional', free: true, pro: true },
      { label: 'Gráficos de evolução', free: true, pro: true },
      { label: 'Criar seu próprio treino', free: true, pro: true },
      { label: 'Alunos ou pacientes ativos', free: 'até X', pro: 'ilimitados' },
      { label: 'Avaliação física completa (bioimpedância)', free: 'básica', pro: true },
      { label: 'PDF de treino, dieta e medidas com sua logo', free: false, pro: true },
      { label: 'Perfil no marketplace + métricas do perfil', free: false, pro: true },
      { label: 'Agenda com disponibilidade e lembretes', free: false, pro: true },
      { label: 'Anamnese digital ilimitada', free: false, pro: true },
      { label: 'Suporte prioritário', free: false, pro: true },
    ],
    footnote:
      'Sem cartão agora, sem cobrança agora. O app ainda não está publicado — nada aqui é cobrado até o lançamento.',
  },

  faq: {
    kicker: 'Dúvidas',
    title: 'O que perguntam antes de entrar',
    items: [
      {
        q: 'Quando o app lança?',
        a: 'Está em testes finais. Vai para a App Store e o Google Play em breve. Entre na lista e você recebe o aviso no dia — nada além disso.',
      },
      {
        q: 'Preciso ter um personal para usar?',
        a: 'Não. Dá para montar seu próprio treino, executar e registrar tudo sozinho. Quando contratar um profissional, é só digitar o código dele e vincular. O que você já registrou continua lá.',
      },
      {
        q: 'Funciona no computador?',
        a: 'Sim. Roda no iPhone, no Android e no navegador, com a mesma conta e os mesmos dados.',
      },
      {
        q: 'Meu personal e meu nutricionista vão ver tudo sobre mim?',
        a: 'Só o que você liberar. O compartilhamento entre os dois é um botão no seu perfil: enquanto estiver desligado, cada um vê apenas a própria área. Você liga e desliga quando quiser.',
      },
      {
        q: 'Sou personal (ou nutricionista). Como entro?',
        a: 'Você se cadastra escolhendo o perfil profissional e a conta passa por verificação. Enquanto não for verificada, ela não aparece na busca e nenhum aluno consegue se vincular. É assim de propósito: ninguém sem registro atende no IronLynk.',
      },
      {
        q: 'Posso ser profissional e aluno na mesma conta?',
        a: 'Pode. Quem atende também treina. A mesma conta alterna entre o painel profissional e o seu próprio treino.',
      },
      {
        q: 'Vai ser pago?',
        a: 'Vai existir um plano gratuito que dá para usar de verdade: treino, dieta, execução, histórico e chat. O Pro é para quem atende alunos e precisa de marca no material, agenda e volume. Preço ainda em definição.',
      },
      {
        q: 'E os meus dados?',
        a: 'São seus. Você apaga a conta e todos os dados dentro do próprio app, sem precisar mandar e-mail para ninguém. Tratamos dados conforme a LGPD — está tudo escrito na Política de Privacidade.',
      },
      {
        q: 'O app está em português?',
        a: 'Português e inglês, com troca de idioma dentro do app.',
      },
    ],
  },

  finalCta: {
    title: 'Entre na lista de espera',
    text: 'Um e-mail no dia do lançamento. Depois disso, só se você quiser.',
  },

  footer: {
    tagline: 'Forge Your Strongest You',
    links: [
      { href: '/privacidade.html', label: 'Privacidade' },
      { href: '/termos.html', label: 'Termos de Uso' },
      { href: '/suporte/', label: 'Suporte' },
    ],
    contact: 'contact@ironlynk.app',
    rights: 'Todos os direitos reservados.',
  },

  support: {
    metaTitle: 'Suporte — IronLynk',
    metaDescription: 'Central de suporte do IronLynk: como falar com a gente, tempo de resposta e dúvidas frequentes.',
    title: 'Suporte',
    intro:
      'Precisa de ajuda, achou um bug ou quer falar sobre a sua conta? Escreve para a gente. Respondemos em até 2 dias úteis.',
    emailLabel: 'E-mail de contato',
    sections: [
      {
        title: 'Antes de escrever, ajuda muito se você mandar',
        items: [
          'O e-mail cadastrado na sua conta.',
          'Se é iPhone, Android ou navegador (e qual versão, se souber).',
          'O que você estava tentando fazer quando o problema aconteceu.',
          'Um print da tela, se der.',
        ],
      },
      {
        title: 'Conta e dados',
        items: [
          'Apagar a conta: dá para fazer dentro do app, em Configurações. Apaga os dados junto e não tem volta.',
          'Trocar de e-mail ou senha: também dentro do app, em Perfil.',
          'Pedidos de LGPD (acesso, correção, portabilidade): escreve para contact@ironlynk.app com o assunto "LGPD".',
        ],
      },
      {
        title: 'Profissionais',
        items: [
          'Contas de personal trainer e nutricionista passam por verificação antes de aparecer para alunos.',
          'Problema com verificação ou com o código profissional: escreve com o assunto "Verificação".',
        ],
      },
    ],
    backHome: 'Voltar para a página inicial',
  },
};

export const en = {
  meta: {
    title: 'IronLynk — Training, nutrition and progress in one app',
    description:
      'The app that connects athletes, personal trainers and nutritionists. Guided workouts, meal plans, full body assessment and progress you can actually see.',
  },

  nav: {
    links: [
      { href: '#como-funciona', label: 'How it works' },
      { href: '#diferenciais', label: 'What sets it apart' },
      { href: '#para-quem', label: 'Who it is for' },
      { href: '#planos', label: 'Plans' },
      { href: '#faq', label: 'FAQ' },
    ],
    cta: 'Join the list',
  },

  hero: {
    eyebrow: 'Athlete · Personal Trainer · Nutritionist',
    title: 'Training, nutrition and progress.',
    titleAccent: 'One app.',
    subtitle:
      'IronLynk puts the person training, the person writing the program and the person writing the diet in the same place. No spreadsheet lost in a chat thread, no PDF nobody opens, no guessing whether it worked.',
    formLabel: 'We will email you on launch day:',
    storeSoon: 'Coming soon to',
    stores: ['App Store', 'Google Play'],
    note: 'Runs in the browser too, same account.',
  },

  waitlist: {
    placeholder: 'Your best email',
    button: 'Notify me',
    sending: 'Sending...',
    successTitle: 'Done.',
    successText: "You're on the list. We'll email you on launch day.",
    errorInvalid: 'That email looks off. Check it and try again.',
    errorRate: 'Too many attempts. Try again in a bit.',
    errorNetwork: 'Connection problem. Try again.',
    privacy: 'Launch notice only. No spam, and we never pass your email on.',
  },

  problem: {
    kicker: 'The problem',
    title: 'Right now your routine lives in five different places',
    items: [
      'The program arrives as a PDF and disappears into the chat by week three.',
      'The diet comes in a Word file. You remember breakfast and improvise the rest of the day.',
      'The body assessment sits on a paper sheet nobody compares with the one from three months ago.',
      "Your trainer has no idea what the nutritionist prescribed. The nutritionist has no idea how training is going.",
      'At the end of the month nobody can prove you progressed. Everyone just assumes.',
    ],
    close: 'You can work like that. You just cannot improve like that.',
  },

  how: {
    kicker: 'How it works',
    title: 'Three steps and you are training',
    steps: [
      {
        n: '01',
        title: 'Connect',
        text: 'Your trainer gives you a code. You type it once and the program lands in your app. Same flow for your nutritionist.',
      },
      {
        n: '02',
        title: 'Train and log',
        text: 'Sets, reps, load and rest on screen, with a demo GIF and step-by-step instructions per exercise. The app times your rest and stores every set you lifted.',
      },
      {
        n: '03',
        title: 'Watch it move',
        text: 'Weight, measurements, body fat and muscle mass turn into charts. No more relying on memory and the gym scale.',
      },
    ],
  },

  differentials: {
    kicker: 'What sets it apart',
    title: 'What IronLynk does that others do not do together',
    items: [
      {
        title: 'Your trainer and your nutritionist finally talk',
        text: 'If you allow it, your trainer sees your diet, your nutritionist sees your training, and the two of them talk inside the app. Sharing is a single switch on your profile: turn it on and off whenever you want.',
        tag: 'You decide',
      },
      {
        title: 'Professionals are verified before they show up',
        text: 'Every trainer and nutritionist account goes through verification. Until it is verified, the profile does not appear in search and no athlete can connect to it.',
        tag: 'Trust',
      },
      {
        title: 'A real body assessment, not just weight',
        text: 'Body fat, muscle mass, skeletal muscle, water, protein and basal metabolic rate. Plus 14 circumferences, with arms, thighs and calves measured on each side. Exports as a PDF branded by the professional.',
        tag: 'Bioimpedance',
      },
      {
        title: 'What happens between sessions',
        text: 'A 30-second daily log: type of day, diet adherence, energy and sleep. Your professional stops guessing how your week went and adjusts based on what actually happened.',
        tag: 'My Day',
      },
    ],
  },

  audiences: {
    kicker: 'Who it is for',
    title: 'One app, three points of view',
    tabs: [
      {
        id: 'aluno',
        label: 'If you train',
        headline: 'Open the app and know exactly what today is',
        items: [
          "Today's session with sets, reps, load and a rest timer that runs itself.",
          'A demo GIF and step-by-step notes on every exercise.',
          'End-of-session summary: total volume lifted, duration and sets completed.',
          'Meal plan by meal, from breakfast to the last one, with your nutritionist notes.',
          'Charts for weight, measurements and body composition.',
          'My Day: energy, sleep and diet adherence in half a minute.',
          'Direct chat with your trainer and your nutritionist.',
          'Booking: schedule sessions and consultations in the app instead of negotiating by message.',
          'No professional yet? Build your own program and log it the same way.',
        ],
      },
      {
        id: 'personal',
        label: 'For trainers',
        headline: 'Less time building spreadsheets, more time coaching',
        items: [
          'Build sessions in phases — warm-up, main work, finisher — with sets, reps, load and rest.',
          'Exercise library with GIFs and instructions. Missing one? Add your own.',
          'Duplicate a program from one athlete to another in two taps and adjust what changes.',
          'Digital intake form: the athlete fills it in, you review and release it.',
          'Full body assessment with bioimpedance and circumferences, exported as a PDF with your logo.',
          'Athlete dashboard: who trained, how much they lifted, who has been missing for a week.',
          'Booking with your availability, confirmation and a 24h reminder.',
          'Invite code: the athlete signs up alone and shows up already linked to you.',
          'Marketplace profile: show up for people looking for a trainer in your city.',
        ],
      },
      {
        id: 'nutricionista',
        label: 'For nutritionists',
        headline: 'Deliver the plan and see what the patient did with it',
        items: [
          'Meal plan per meal, with description, amounts and notes.',
          'Draft and publish: the patient only sees it when you decide to publish.',
          'PDF of the plan with your branding, ready to send or print.',
          'Digital nutrition intake form, filled by the patient and reviewed by you.',
          'Diet adherence in the daily log: followed fully, partly or not at all — and what they ate off-plan.',
          'Measurements and body composition in the same place as the plan.',
          'Consultation booking with confirmation and automatic reminder.',
          'Marketplace profile with bio, specialties and social links.',
        ],
      },
    ],
  },

  marketplace: {
    kicker: 'Marketplace',
    title: 'No professional yet? Find one inside the app.',
    text: 'Search for trainers and nutritionists by city or by "near me". See bio, specialties and whether they work in person, online or both. Talk in chat before committing to anything.',
    proTitle: 'If you take clients',
    proText: 'Your profile becomes a storefront inside the app your athletes already use: bio, specialties, social links, view counter and likes. You only appear if you want to — it is a switch on your profile.',
    bullets: [
      'Search by city or proximity',
      'In person, online or hybrid',
      'Talk before you hire',
      'Verified professionals only',
    ],
  },

  plans: {
    kicker: 'Plans',
    badge: 'Draft — still being decided',
    title: 'Free to train. Pro for those who coach.',
    subtitle:
      'Limits and pricing are not locked yet. The table below is the direction we are heading, not a promise. People on the waiting list get asked before we settle it.',
    freeName: 'Free',
    freeTag: 'If you train',
    proName: 'Pro',
    proTag: 'If you coach',
    yes: 'Included',
    no: 'Not included',
    rows: [
      { label: 'Guided workouts, execution and history', free: true, pro: true },
      { label: 'Meal plan and daily log', free: true, pro: true },
      { label: 'Chat with your professional', free: true, pro: true },
      { label: 'Progress charts', free: true, pro: true },
      { label: 'Build your own workouts', free: true, pro: true },
      { label: 'Active athletes or patients', free: 'up to X', pro: 'unlimited' },
      { label: 'Full body assessment (bioimpedance)', free: 'basic', pro: true },
      { label: 'Workout, diet and measurement PDFs with your logo', free: false, pro: true },
      { label: 'Marketplace profile + profile metrics', free: false, pro: true },
      { label: 'Booking with availability and reminders', free: false, pro: true },
      { label: 'Unlimited digital intake forms', free: false, pro: true },
      { label: 'Priority support', free: false, pro: true },
    ],
    footnote:
      'No card now, no charge now. The app is not published yet — nothing here is billed before launch.',
  },

  faq: {
    kicker: 'FAQ',
    title: 'What people ask before joining',
    items: [
      {
        q: 'When does it launch?',
        a: 'Final testing. It goes to the App Store and Google Play soon. Join the list and you get the notice on launch day — nothing else.',
      },
      {
        q: 'Do I need a personal trainer to use it?',
        a: 'No. You can build your own program, run it and log everything alone. When you hire a professional, type their code to connect. Everything you already logged stays.',
      },
      {
        q: 'Does it work on a computer?',
        a: 'Yes. iPhone, Android and browser, same account and same data.',
      },
      {
        q: 'Will my trainer and nutritionist see everything about me?',
        a: 'Only what you allow. Sharing between them is a switch on your profile: while it is off, each one sees only their own area. You turn it on and off whenever you want.',
      },
      {
        q: 'I am a trainer or nutritionist. How do I get in?',
        a: 'You sign up with a professional profile and the account goes through verification. Until it is verified, it does not appear in search and no athlete can connect to it. That is on purpose: nobody unregistered coaches on IronLynk.',
      },
      {
        q: 'Can I be a professional and an athlete on the same account?',
        a: 'Yes. People who coach also train. The same account switches between the professional dashboard and your own training.',
      },
      {
        q: 'Will it cost money?',
        a: 'There will be a free plan you can actually use: training, diet, execution, history and chat. Pro is for people who coach and need branded material, booking and volume. Pricing still being decided.',
      },
      {
        q: 'What about my data?',
        a: 'It is yours. You can delete your account and all its data inside the app, without emailing anyone. Data is handled under Brazilian data protection law (LGPD) — it is all written in the Privacy Policy.',
      },
      {
        q: 'What languages does the app support?',
        a: 'Portuguese and English, switchable inside the app.',
      },
    ],
  },

  finalCta: {
    title: 'Join the waiting list',
    text: 'One email on launch day. After that, only if you want more.',
  },

  footer: {
    tagline: 'Forge Your Strongest You',
    links: [
      { href: '/privacidade.html', label: 'Privacy' },
      { href: '/termos.html', label: 'Terms of Use' },
      { href: '/suporte/', label: 'Support' },
    ],
    contact: 'contact@ironlynk.app',
    rights: 'All rights reserved.',
  },

  support: {
    metaTitle: 'Support — IronLynk',
    metaDescription: 'IronLynk support: how to reach us, response time and common questions.',
    title: 'Support',
    intro:
      'Need help, found a bug or want to talk about your account? Write to us. We answer within 2 business days.',
    emailLabel: 'Contact email',
    sections: [
      {
        title: 'Before you write, it helps a lot to include',
        items: [
          'The email registered on your account.',
          'Whether you are on iPhone, Android or browser (and the version, if you know it).',
          'What you were trying to do when the problem happened.',
          'A screenshot, if you can.',
        ],
      },
      {
        title: 'Account and data',
        items: [
          'Deleting your account: you can do it inside the app, under Settings. It deletes your data with it and cannot be undone.',
          'Changing email or password: also inside the app, under Profile.',
          'Data protection requests (access, correction, portability): write to contact@ironlynk.app with the subject "LGPD".',
        ],
      },
      {
        title: 'Professionals',
        items: [
          'Trainer and nutritionist accounts are verified before they appear to athletes.',
          'Trouble with verification or with a professional code: write with the subject "Verification".',
        ],
      },
    ],
    backHome: 'Back to the home page',
  },
};

export const dictionaries = { pt, en };
