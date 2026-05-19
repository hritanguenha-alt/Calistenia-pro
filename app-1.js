/* ===== DATA ===== */

const DAYS = [
  {
    id: 'seg',
    name: 'Segunda-Feira',
    emoji: '💪',
    focus: 'PEITO · OMBRO · TRÍCEPS',
    level: 'AVANÇADO',
    time: '60-70 MIN',
    exercises: [
      {
        name: 'Archer Push-up',
        icon: '🏹',
        sets: '8', reps: '6 cada',
        focus: 'Peitoral maior, estabilização unilateral',
        rest: '90s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Avançado',
        desc: 'Com as mãos afastadas, empurre de um lado mantendo o outro braço esticado. Movimento de archer. Transição para one arm push-up.',
        cues: ['Corpo em linha reta', 'Cotovelo flectido a 45°', 'Escápulas estáveis', 'Controle excêntrico 3s'],
        progression: 'Aumente ROM até o peito tocar o chão. Depois tente o one arm push-up negativo.'
      },
      {
        name: 'Parallel Bar Dips',
        icon: '⬇️',
        sets: '4', reps: '8-10',
        focus: 'Tríceps, peitoral inferior, ombros anteriores',
        rest: '90s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Intermediário',
        desc: 'Nas barras paralelas, desça controlado inclinando levemente o tronco para frente para ativar mais o peito.',
        cues: ['Descida 3 segundos', 'Cotovelos para trás não para os lados', 'Full extension no topo', 'Ombros deprimidos'],
        progression: 'Adicione peso (dip belt). Progressão para ring dips.'
      },
      {
        name: 'Diamond Push-up com Pausa 3s',
        icon: '💎',
        sets: '4', reps: '8',
        focus: 'Tríceps, peitoral esternal, deltóide anterior',
        rest: '75s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Intermediário',
        desc: 'Mãos formando losango sob o esterno. Pausa de 3 segundos no ponto mais baixo.',
        cues: ['Quadris neutros', 'Pressão ativa nas mãos', 'Pausa sem relaxar', 'Full extension explosiva'],
        progression: 'Adicione isometria. Depois diamonds com elevação dos pés.'
      },
      {
        name: 'Pike Push-up Elevado',
        icon: '⬆️',
        sets: '3', reps: '8-10',
        focus: 'Deltóide, trapézio, tríceps — base para handstand push-up',
        rest: '75s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Intermediário',
        desc: 'Pés elevados numa caixa, quadril alto formando um V invertido. Desça a cabeça entre as mãos.',
        cues: ['Cabeça entre as mãos ao descer', 'Cotovelos alinhados', 'Quadril alto o máximo', 'Olhar para os pés'],
        progression: 'Elevar mais os pés. Depois wall-facing HSPU.'
      },
      {
        name: 'Decline Push-up Lento (3s descida)',
        icon: '📐',
        sets: '4', reps: '8',
        focus: 'Peitoral superior, deltóide anterior',
        rest: '60s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Básico',
        desc: 'Pés elevados, descida em 3 segundos, subida explosiva.',
        cues: ['Controle total na descida', 'Subida em 1s', 'Core ativado', 'Não trave o cotovelo'],
        progression: 'Aumente o tempo da descida para 5s depois 8s.'
      },
      {
        name: 'Chin-Up Lento (3-0-1)',
        icon: '🧲',
        sets: '4', reps: '5-6',
        focus: 'Bíceps, dorsal, core — força funcional',
        rest: '90s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Intermediário',
        desc: 'Pegada supinada. Suba em 1s, mantenha 0s no topo, desça em 3s.',
        cues: ['Queixo acima da barra no topo', 'Escápulas retraídas', 'Cotovelos apontam para baixo', 'Não balançar'],
        progression: 'Adicione peso. Depois one arm chin-up progressions.'
      }
    ]
  },
  {
    id: 'ter',
    name: 'Terça-Feira',
    emoji: '🔥',
    focus: 'CORE · ABDOMINAL COMPLETO',
    level: 'AVANÇADO',
    time: '45-55 MIN',
    exercises: [
      {
        name: 'Hollow Body Rock',
        icon: '🫘',
        sets: '4', reps: '40s',
        focus: 'Reto abdominal, iliopsoas, estabilizadores da coluna',
        rest: '60s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Intermediário',
        desc: 'Posição hollow body (lombares pressionadas no chão, pernas e ombros levantados) e balance para frente e para trás.',
        cues: ['Costas planas no chão', 'Queixo neutro', 'Pernas esticadas', 'Respiração constante'],
        progression: 'Aumentar tempo. Base para L-sit e front lever.'
      },
      {
        name: 'L-Sit no Chão',
        icon: '🪑',
        sets: '4', reps: '10-15s',
        focus: 'Core compressor, quadríceps, tríceps, dorsal, ombros',
        rest: '90s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Avançado',
        desc: 'Sentado no chão, mãos ao lado dos quadris, empurre o chão e eleve o corpo com pernas paralelas ao chão.',
        cues: ['Pernas horizontais', 'Ombros deprimidos', 'Punhos em ângulo neutro', 'Não deixar os ombros subir'],
        progression: 'Progrida para L-sit na barra, depois V-sit.'
      },
      {
        name: 'Bicycle Crunch Lento',
        icon: '🚲',
        sets: '3', reps: '20 reps',
        focus: 'Oblíquos, reto abdominal, rotação funcional',
        rest: '45s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Básico',
        desc: 'Deitado, simule pedalar cruzando cotovelo ao joelho oposto em ritmo lento e controlado.',
        cues: ['Lombar no chão', '2s em cada posição', 'Não puxar o pescoço', 'Full rotation'],
        progression: 'Aumentar tempo de isometria no cruzamento.'
      },
      {
        name: 'Side Plank com Elevação de Quadril',
        icon: '↕️',
        sets: '3', reps: '10 cada',
        focus: 'Oblíquos, glúteo médio, estabilizadores laterais',
        rest: '60s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Básico',
        desc: 'Em side plank no antebraço, desça o quadril até quase tocar o chão, depois eleve acima da linha.',
        cues: ['Corpo alinhado lateral', 'Não rotacionar o tronco', 'Respiração ritmada', 'Glúteo contraído'],
        progression: 'Adicione peso. Depois side plank estrela (top leg levantada).'
      },
      {
        name: 'Dragon Flag Negativo',
        icon: '🐉',
        sets: '4', reps: '5',
        focus: 'Core total, espinha torácica, força absoluta',
        rest: '90s',
        tag: 'mais-dificil',
        tagLabel: 'AVANÇADO',
        difficulty: 'Elite',
        desc: 'Segure um banco/barra atrás da cabeça deitado. Suba o corpo em linha reta e desça lentamente (5s). Exercício do Bruce Lee.',
        cues: ['Corpo rígido como prancha', 'Não dobrar nos quadris', 'Descida MUITO lenta', 'Ombros no banco sempre'],
        progression: 'Comece com joelhos dobrados. Depois pernas esticadas. Depois suba e desça.'
      },
      {
        name: 'Wall Handstand Hold',
        icon: '🤸',
        sets: '4', reps: '20-30s',
        focus: 'Ombros, core, equilíbrio, inversão',
        rest: '60s',
        tag: 'mais-dificil',
        tagLabel: 'AVANÇADO',
        difficulty: 'Avançado',
        desc: 'Handstand com os calcanhares na parede (chest-to-wall). Foco em forma perfeita: corpo reto, ombros abertos, core firme.',
        cues: ['Empurre o chão', 'Olhe para as mãos', 'Corpo em linha reta', 'Respire normalmente'],
        progression: 'Retire a parede gradualmente. Depois HSPU negativo.'
      }
    ]
  },
  {
    id: 'qua',
    name: 'Quarta-Feira',
    emoji: '🦵',
    focus: 'PERNAS · GLÚTEOS · PANTURRILHAS',
    level: 'AVANÇADO',
    time: '55-65 MIN',
    exercises: [
      {
        name: 'Bulgarian Split Squat Lento (4s descida)',
        icon: '🇧🇬',
        sets: '4', reps: '8-10 cada',
        focus: 'Quadríceps, glúteo, estabilidade do joelho',
        rest: '90s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Avançado',
        desc: 'Pé traseiro elevado numa cadeira/banco. Desça em 4 segundos até o joelho traseiro quase tocar o chão.',
        cues: ['Torso levemente inclinado para frente', 'Joelho da frente não passa a ponta do pé', 'Descida controlada', 'Subida explosiva'],
        progression: 'Adicione carga (mochila, halteres). Depois pistol squat negativo.'
      },
      {
        name: 'Nordic Curl',
        icon: '❄️',
        sets: '3', reps: '5-8',
        focus: 'Isquiotibiais (excêntrico avançado), prevenção de lesões',
        rest: '90s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Avançado',
        desc: 'Pés presos sob algo, joelhos no chão. Desça o corpo à frente usando só os isquiotibiais para segurar.',
        cues: ['Quadril neutro', 'Descida o mais lenta possível', 'Use as mãos para chegar no chão', 'Subida com ajuda dos braços'],
        progression: 'Reduza a ajuda dos braços na subida. Excelente para prevenção de lesões.'
      },
      {
        name: 'Hip Thrust Single Leg com Pausa 3s',
        icon: '🍑',
        sets: '4', reps: '10 cada',
        focus: 'Glúteo máximo, estabilizadores pélvicos',
        rest: '75s',
        tag: 'bodybuilder',
        tagLabel: 'BODYBUILDER',
        difficulty: 'Intermediário',
        desc: 'Ombros num banco, uma perna levantada. Empurre o quadril para cima e segure 3 segundos no topo.',
        cues: ['Pausa isométrica no topo', 'Pelve neutra', 'Não hiperstenda a lombar', 'Respiração no top'],
        progression: 'Progressão natural para hip thrust com carga ou pistol hip thrust.'
      },
      {
        name: 'Single Leg Calf Raise no Degrau',
        icon: '🦵',
        sets: '4', reps: '15-20 cada',
        focus: 'Gastrocnêmio e sóleo — panturrilhas completas',
        rest: '60s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Básico',
        desc: 'Pé da frente do degrau, salto levantado. Desça abaixo do nível do degrau (full ROM) e suba alto.',
        cues: ['Full ROM — máxima amplitude', 'Pausa 1s no topo', 'Descida controlada', 'Não usar o quadril'],
        progression: 'Adicione peso na mochila. Depois explosivo jump calf raises.'
      },
      {
        name: 'Superman Hold com Braços Estendidos',
        icon: '🦸',
        sets: '3', reps: '15-30s',
        focus: 'Extensores da coluna, glúteo, paravertebrais',
        rest: '45s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Básico',
        desc: 'Deitado de bruços, levante braços e pernas simultaneamente. Hold isométrico.',
        cues: ['Olhar neutro (não levante a cabeça)', 'Glúteo contraído', 'Respire normalmente', 'Aumente progressivamente'],
        progression: 'Base para back lever e arquear na barra.'
      },
      {
        name: 'Pistol Squat Assistido',
        icon: '🔫',
        sets: '3', reps: '5-6 cada',
        focus: 'Quadríceps, equilíbrio, força unilateral avançada',
        rest: '75s',
        tag: 'bodybuilder',
        tagLabel: 'BODYBUILDER',
        difficulty: 'Elite',
        desc: 'Agachamento em uma perna com a outra esticada à frente. Use uma faixa ou parede para assistência inicial.',
        cues: ['Joelho alinhado com o dedo do meio', 'Calcanhar no chão', 'Tronco levemente inclinado', 'Full depth'],
        progression: 'Reduza a assistência. Depois pistol livre. Depois com carga.'
      }
    ]
  },
  {
    id: 'qui',
    name: 'Quinta-Feira',
    emoji: '⬆️',
    focus: 'PULL · COSTAS · BÍCEPS',
    level: 'ORIGINAL',
    time: '60-60 MIN',
    exercises: [
      {
        name: 'Scapular Pull-up',
        icon: '🦅',
        sets: '3', reps: '10-12',
        focus: 'Estabilizadores da escápula — BASE de tudo',
        rest: '60s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Básico',
        desc: 'Pendurado na barra, sem dobrar os cotovelos. Apenas retraia e deprima as escápulas levantando levemente o corpo.',
        cues: ['Braços retos o tempo todo', 'Movimento vem da escápula', 'Full protraction na descida', 'Não balançar o corpo'],
        progression: 'Base essencial para pull-ups e front lever.'
      },
      {
        name: 'Wide Pull-up',
        icon: '↔️',
        sets: '4', reps: '6-8',
        focus: 'Dorsal (ênfase largura), redondo maior',
        rest: '90s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Intermediário',
        desc: 'Pegada pronada larga (1,5x largura dos ombros). Puxe o peito à barra.',
        cues: ['Peito para a barra', 'Cotovelos para baixo', 'Não balançar', 'Escápulas retraídas no topo'],
        progression: 'Adicione peso. Depois archer pull-up.'
      },
      {
        name: 'Australian Pull-up',
        icon: '🦘',
        sets: '4', reps: '12-15',
        focus: 'Dorsal horizontal, bíceps, rombóides',
        rest: '75s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Básico',
        desc: 'Barra baixa (ou mesa). Corpo inclinado, puxe o peito à barra com o corpo rígido.',
        cues: ['Corpo em linha reta como prancha', 'Retração escapular no topo', 'Lento e controlado', 'Varie a inclinação'],
        progression: 'Aumente a inclinação (pés mais altos). Transição para inverted rows com argolas.'
      },
      {
        name: 'Chin-Up Lento (3-1)',
        icon: '🔼',
        sets: '4', reps: '5-7',
        focus: 'Bíceps, dorsal, força relativa',
        rest: '90s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Intermediário',
        desc: 'Pegada supinada. Suba em 1s, segure 1s no topo, desça em 3s.',
        cues: ['Full hang na parte de baixo', 'Cotovelos completos no topo', 'Não usar kip', 'Core firme'],
        progression: 'Adicione carga. Depois commando pull-up.'
      },
      {
        name: 'Dead Hang na Barra',
        icon: '🪢',
        sets: '4', reps: '20-40s',
        focus: 'Força de preensão, descompressão da coluna, mobilidade',
        rest: '60s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Básico',
        desc: 'Simplesmente pendure na barra. Foco em decompressão total da coluna e força de grip.',
        cues: ['Ombros elevados passivamente', 'Respiração diafragmática', 'Dedo mínimo firme', 'Relaxe a coluna'],
        progression: 'Aumentar tempo. Depois dead hang com uma mão alternando.'
      },
      {
        name: 'Hanging Knee Raise',
        icon: '🦵',
        sets: '3', reps: '10-15',
        focus: 'Iliopsoas, core de compressão, grip',
        rest: '60s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Básico',
        desc: 'Pendurado na barra, leve os joelhos ao peito sem balançar o corpo.',
        cues: ['Sem balanço', 'Desça controlado', 'Estabilize com o core', 'Respire no movimento'],
        progression: 'Depois toes-to-bar. Base para front lever raises.'
      }
    ]
  },
  {
    id: 'sex',
    name: 'Sexta-Feira',
    emoji: '🏋️',
    focus: 'PUSH · AVANÇADO · CORE',
    level: 'AVANÇADO',
    time: '60-70 MIN',
    exercises: [
      {
        name: 'Pseudo Planche Push-up',
        icon: '🔮',
        sets: '4', reps: '8-10',
        focus: 'Deltóide anterior, serrátil, peitoral — base para planche',
        rest: '90s',
        tag: 'mais-dificil',
        tagLabel: 'AVANÇADO',
        difficulty: 'Elite',
        desc: 'Mãos viradas para trás, antebraços verticais ao chão, ombros à frente das mãos. Flexão com lean máximo para frente.',
        cues: ['Lean máximo para frente', 'Dedos apontam para trás', 'Ombros MUITO à frente', 'Corpo rígido'],
        progression: 'Essencial para planche push-up. Aumente o lean progressivamente.'
      },
      {
        name: 'Parallel Bar Dips',
        icon: '⬇️',
        sets: '4', reps: '8-12',
        focus: 'Tríceps, peitoral inferior, ombros',
        rest: '90s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Intermediário',
        desc: 'Dips nas barras paralelas com controle total e inclinação leve para frente.',
        cues: ['Descida 3s', 'Cotovelos para trás', 'Inclinação 15-30° para frente', 'Full extension'],
        progression: 'Ring dips. Depois muscle-up dip.'
      },
      {
        name: 'Archer Push-up',
        icon: '🏹',
        sets: '3', reps: '5-6 cada',
        focus: 'Peitoral unilateral, estabilidade de ombro',
        rest: '75s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Avançado',
        desc: 'Descida para um lado com o outro braço esticado. Máxima amplitude.',
        cues: ['Full depth', 'Braço esticado ATIVO', 'Transição suave', 'Controle excêntrico'],
        progression: 'Aumentar ROM. Transição para one arm push-up negativo.'
      },
      {
        name: 'Diamond Push-up com Drop Set',
        icon: '💎',
        sets: '3', reps: 'até falha',
        focus: 'Tríceps, peitoral esternal',
        rest: '90s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Intermediário',
        desc: 'Diamond push-ups até a falha. Imediatamente mude para push-up normal e continue até a falha.',
        cues: ['Primeira série máxima', 'Drop imediato sem descanso', 'Forma perfeita sempre', 'Contar total de reps'],
        progression: 'Aumentar total de reps a cada semana.'
      },
      {
        name: 'Pike Push-up Elevado',
        icon: '⬆️',
        sets: '3', reps: '8-10',
        focus: 'Deltóide, trapézio — progressão para HSPU',
        rest: '75s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Intermediário',
        desc: 'Pés elevados, quadril alto. Desça a cabeça controlado, suba explosivo.',
        cues: ['Quanto mais alto os pés, mais difícil', 'Cabeça entre as mãos', 'Quadril no teto', 'Ombros abertos no topo'],
        progression: 'Elevar mais e mais os pés. Depois HSPU na parede.'
      },
      {
        name: 'Plank (180 total)',
        icon: '🧱',
        sets: '2', reps: '2x 60s',
        focus: 'Core estabilizador — manutenção',
        rest: '60s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Básico',
        desc: 'Plank no antebraço. 2 séries de 60 segundos. Foco em qualidade total.',
        cues: ['Lombar neutra', 'Glúteo contraído', 'Respiração constante', 'Não ceder'],
        progression: 'RKC plank (tensão máxima por 10s), depois ring plank.'
      }
    ]
  },
  {
    id: 'sab',
    name: 'Sábado',
    emoji: '🧘',
    focus: 'MOBILIDADE · INICIANTE · SUAVE',
    level: 'INICIANTE — SUAVE',
    time: '60-60 MIN',
    exercises: [
      {
        name: 'Cat-Cow (Gato-Vaca)',
        icon: '🐱',
        sets: '2', reps: '10 reps',
        focus: 'Mobilidade torácica e lombar, aquecimento da coluna',
        rest: '30s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Iniciante',
        desc: 'Em quatro apoios, alterne entre arquear (cat) e afundar (cow) a coluna, coordenando com a respiração.',
        cues: ['Sincronize com a respiração', 'Maximize o range', 'Pescoço neutro em cat', 'Olhe para cima em cow'],
        progression: 'Transição para thoracic rotation e thread-the-needle.'
      },
      {
        name: 'Hip 90/90 Stretch',
        icon: '🦴',
        sets: '2', reps: '30s cada',
        focus: 'Rotação interna/externa de quadril, piriforme',
        rest: '20s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Iniciante',
        desc: 'Sentado com ambas as pernas em 90° (uma para frente, uma para o lado). Incline sobre cada perna.',
        cues: ['Mantenha o tronco ereto ao inclinar', 'Não force além do conforto', 'Respire profundamente', 'Alterne os lados'],
        progression: 'Adicione rotação ativa. Depois 90/90 com elevação.'
      },
      {
        name: 'Thoracic Rotation',
        icon: '🔄',
        sets: '2', reps: '6 cada',
        focus: 'Mobilidade torácica, descompressão da coluna',
        rest: '20s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Iniciante',
        desc: 'Deitado de lado em posição fetal, gire o tronco superior abrindo o peito. A perna de baixo permanece dobrada.',
        cues: ['Pelve estável', 'Abra o peito ao máximo', 'Mão no chão acompanha o movimento', 'Respire na rotação'],
        progression: 'Transição para open books com peso leve.'
      },
      {
        name: "World's Greatest Stretch",
        icon: '🌍',
        sets: '2', reps: '5 cada',
        focus: 'Quadril, torácica, isquios, mobilidade total',
        rest: '30s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Iniciante',
        desc: 'Lunges com mão no chão, rotação do tronco, depois straighten a perna. Um dos melhores exercícios de mobilidade.',
        cues: ['Controle o movimento', 'Full range em cada posição', 'Sem pressa', 'Respire em cada transição'],
        progression: 'Aumente a amplitude. Adicione peso leve no ombro.'
      },
      {
        name: 'Shoulder Dislocation com Toalha',
        icon: '🏋️',
        sets: '2', reps: '10',
        focus: 'Mobilidade de ombro — ESSENCIAL para calistenia',
        rest: '30s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Iniciante',
        desc: 'Segure uma toalha/faixa larga e passe sobre a cabeça de frente para trás e vice-versa. Gradualmente aproxime as mãos.',
        cues: ['Braços retos', 'Reduza a largura da toalha progressivamente', 'Sem forçar', 'Amplitude máxima'],
        progression: 'Reduzir a largura da pegada. Depois skin the cat nas argolas.'
      },
      {
        name: 'Pigeon Pose',
        icon: '🕊️',
        sets: '2', reps: '20s+ cada',
        focus: 'Quadril, piriforme, flexores do quadril',
        rest: '20s',
        tag: 'mantido',
        tagLabel: 'MANTER',
        difficulty: 'Iniciante',
        desc: 'Do quadrúpede, traga um joelho para frente atrás do pulso. A perna de trás fica esticada. Incline para frente e segure.',
        cues: ['Quadril ao chão', 'Perna de trás ativa', 'Braços esticados à frente', 'Respire e solte a tensão'],
        progression: 'Aumente o tempo. Depois king pigeon.'
      }
    ]
  }
];

/* ===== SKILLS DATA ===== */
const SKILLS = [
  {
    id: 'lsit',
    name: 'L-Sit',
    icon: '🪑',
    level: 'basic',
    levelLabel: 'INICIANTE',
    desc: 'O L-Sit é o ponto de partida de toda calistenia avançada. Fortalece o core, quadríceps, tríceps e dorsal ao mesmo tempo. Foco: comprimir as pernas paralelas ao chão enquanto o corpo está elevado.',
    focus: 'Core, Quadríceps, Tríceps, Ombros',
    targetHold: '10–30 segundos',
    weeklyTime: '15 min/dia, 5×/semana',
    program: [
      { week: 'SEMANA 1-2', exercises: [{ name: 'Tuck Sit no chão', sets: '6 × 5s' }, { name: 'Hollow Body Hold', sets: '4 × 30s' }, { name: 'Leg Raises deitado', sets: '3 × 15' }] },
      { week: 'SEMANA 3-4', exercises: [{ name: 'Advanced Tuck no chão', sets: '6 × 8s' }, { name: 'L-Sit uma perna', sets: '4 × 5s cada' }, { name: 'Compression Stretch', sets: '5 × 30s' }] },
      { week: 'SEMANA 5-8', exercises: [{ name: 'L-Sit completo no chão', sets: '5 × 5s' }, { name: 'L-Sit na barra', sets: '4 × 5s' }, { name: 'Toes to bar', sets: '3 × 8' }] },
      { week: 'SEMANA 9+', exercises: [{ name: 'L-Sit hold contínuo', sets: '5 × 10-30s' }, { name: 'L-Sit para V-Sit', sets: '3 × 3' }, { name: 'Hanging L-Sit', sets: '4 × 8s' }] }
    ]
  },
  {
    id: 'muscleup',
    name: 'Muscle-Up',
    icon: '⬆️',
    level: 'inter',
    levelLabel: 'INTERMEDIÁRIO',
    desc: 'O Muscle-Up combina pull-up com dip em um único movimento fluido. Requer força de pull e push muito acima da barra, além de coordenação da transição.',
    focus: 'Dorsal, Peitoral, Tríceps, Ombros',
    targetHold: '1–5 reps controladas',
    weeklyTime: '15 min/dia, 5×/semana',
    program: [
      { week: 'SEMANA 1-2', exercises: [{ name: 'Explosive Pull-up (chin over bar)', sets: '5 × 3' }, { name: 'High Pull-up (chest to bar)', sets: '4 × 3' }, { name: 'Muscle-up negativo (descida lenta)', sets: '5 × 3' }] },
      { week: 'SEMANA 3-4', exercises: [{ name: 'False grip dead hang', sets: '5 × 15s' }, { name: 'False grip chin-up', sets: '4 × 5' }, { name: 'Band-assisted muscle-up', sets: '5 × 3' }] },
      { week: 'SEMANA 5-8', exercises: [{ name: 'Muscle-up com elástico fraco', sets: '5 × 3' }, { name: 'Explosive pull-up + transition drill', sets: '4 × 3' }, { name: 'Ring muscle-up negativo', sets: '3 × 3' }] },
      { week: 'SEMANA 9+', exercises: [{ name: 'Muscle-up na barra livre', sets: '5 × 1-3' }, { name: 'Ring muscle-up assistido', sets: '3 × 3' }, { name: 'Slow muscle-up (3s cada fase)', sets: '3 × 2' }] }
    ]
  },
  {
    id: 'frontlever',
    name: 'Front Lever',
    icon: '🔛',
    level: 'advanced',
    levelLabel: 'AVANÇADO',
    desc: 'No Front Lever, o corpo fica horizontal na barra com os braços retos acima da cabeça. É um dos exercícios de compressão e força de core mais difíceis da calistenia.',
    focus: 'Dorsal, Core, Ombros posteriores, Glúteo',
    targetHold: '5–10 segundos',
    weeklyTime: '20 min/dia, 5×/semana',
    program: [
      { week: 'SEMANA 1-3', exercises: [{ name: 'Tuck Front Lever Hold', sets: '6 × 5s' }, { name: 'Scapular pull-up', sets: '4 × 10' }, { name: 'Hollow body rock', sets: '4 × 30s' }] },
      { week: 'SEMANA 4-6', exercises: [{ name: 'Advanced Tuck FL', sets: '6 × 5s' }, { name: 'Front Lever Raises (tuck)', sets: '4 × 5' }, { name: 'Dragon flag negativo', sets: '3 × 5' }] },
      { week: 'SEMANA 7-10', exercises: [{ name: 'One leg Front Lever', sets: '5 × 5s cada' }, { name: 'Straddle FL Hold', sets: '5 × 3s' }, { name: 'FL raises parciais', sets: '3 × 5' }] },
      { week: 'SEMANA 11+', exercises: [{ name: 'Full Front Lever Hold', sets: '5 × 3-5s' }, { name: 'Front Lever Pulls', sets: '4 × 3' }, { name: 'Front Lever negativo', sets: '3 × 3' }] }
    ]
  },
  {
    id: 'backlever',
    name: 'Back Lever',
    icon: '🔙',
    level: 'advanced',
    levelLabel: 'AVANÇADO',
    desc: 'O Back Lever é a posição horizontal invertida na barra. Geralmente aprendido antes do front lever. Exige grande mobilidade de ombro e força de biceps, core e lombares.',
    focus: 'Ombros, Bíceps, Lombares, Core',
    targetHold: '5–10 segundos',
    weeklyTime: '15 min/dia, 5×/semana',
    program: [
      { week: 'SEMANA 1-2', exercises: [{ name: 'Skin the Cat (full rotation)', sets: '5 × 5' }, { name: 'German Hang hold', sets: '5 × 10s' }, { name: 'Back lever tuck hold', sets: '5 × 5s' }] },
      { week: 'SEMANA 3-4', exercises: [{ name: 'Advanced tuck back lever', sets: '5 × 5s' }, { name: 'One leg back lever', sets: '4 × 5s' }, { name: 'Superman hold avançado', sets: '4 × 20s' }] },
      { week: 'SEMANA 5-8', exercises: [{ name: 'Straddle back lever', sets: '5 × 5s' }, { name: 'Full back lever hold', sets: '5 × 3s' }, { name: 'Back lever negativo', sets: '3 × 5s' }] },
      { week: 'SEMANA 9+', exercises: [{ name: 'Full back lever hold', sets: '5 × 5-10s' }, { name: 'Archer back lever', sets: '3 × 5s' }, { name: 'Back to front lever transition', sets: '3 × 2' }] }
    ]
  },
  {
    id: 'humanflag',
    name: 'Human Flag',
    icon: '🚩',
    level: 'advanced',
    levelLabel: 'AVANÇADO',
    desc: 'O Human Flag é o corpo horizontal seguro num poste vertical. Push com o braço de baixo, pull com o de cima. Um dos movimentos mais impressionantes da calistenia.',
    focus: 'Oblíquos, Deltóides laterais, Dorsal, Core lateral',
    targetHold: '3–8 segundos',
    weeklyTime: '15 min/dia, 5×/semana',
    program: [
      { week: 'SEMANA 1-3', exercises: [{ name: 'Side plank avançado (1 min)', sets: '4 × 60s' }, { name: 'Tuck human flag', sets: '5 × 3s' }, { name: 'Band-assisted flag', sets: '5 × 5s' }] },
      { week: 'SEMANA 4-6', exercises: [{ name: 'One leg flag', sets: '5 × 3s' }, { name: 'Straddle flag', sets: '5 × 3s' }, { name: 'Flag negativo', sets: '4 × 3' }] },
      { week: 'SEMANA 7-10', exercises: [{ name: 'Straddle flag', sets: '5 × 5s' }, { name: 'Full flag negativo lento', sets: '4 × 3' }, { name: 'Flag + dip (combinado)', sets: '3 × 2' }] },
      { week: 'SEMANA 11+', exercises: [{ name: 'Full human flag hold', sets: '5 × 3-8s' }, { name: 'Flag press (up/down)', sets: '3 × 3' }, { name: 'Flag ambulante (mover as mãos)', sets: '2 × 2' }] }
    ]
  },
  {
    id: 'handstand',
    name: 'Handstand',
    icon: '🤸',
    level: 'advanced',
    levelLabel: 'AVANÇADO',
    desc: 'O Handstand livre é o pré-requisito para HSPU, planche e muitas skills avançadas. Requer equilíbrio, força de ombro, e controle total do centro de massa.',
    focus: 'Deltóides, Tríceps, Core, Equilíbrio',
    targetHold: '10–30 segundos livres',
    weeklyTime: '20 min/dia, 6×/semana',
    program: [
      { week: 'SEMANA 1-3', exercises: [{ name: 'Wall handstand hold (chest to wall)', sets: '5 × 20s' }, { name: 'Pike push-up elevado', sets: '4 × 8' }, { name: 'Shoulder mobility', sets: '5 min' }] },
      { week: 'SEMANA 4-6', exercises: [{ name: 'Kick to handstand (parede)', sets: '5 × 5' }, { name: 'Handstand tap na parede', sets: '5 × 15s' }, { name: 'HSPU negativo', sets: '4 × 5' }] },
      { week: 'SEMANA 7-10', exercises: [{ name: 'Free balance attempts', sets: '10 × max hold' }, { name: 'Handstand pirouette', sets: '5 × 5' }, { name: 'Handstand walks na parede', sets: '3 × 5m' }] },
      { week: 'SEMANA 11+', exercises: [{ name: 'Free handstand hold', sets: '10 × 10-30s' }, { name: 'Handstand push-up livre', sets: '3 × 3' }, { name: 'One arm HS progressions', sets: '5 × 5s' }] }
    ]
  },
  {
    id: 'planche',
    name: 'Planche',
    icon: '🪂',
    level: 'elite',
    levelLabel: 'ELITE',
    desc: 'A Planche é o pico da força de empurrar no solo — o corpo horizontal suspenso apenas pelas mãos. Leva 1 a 3 anos de treinamento dedicado. A jornada vale cada segundo.',
    focus: 'Serrátil, Deltóide anterior, Core, Peitoral',
    targetHold: '3–10 segundos full planche',
    weeklyTime: '20 min/dia, 6×/semana',
    program: [
      { week: 'SEMANA 1-4', exercises: [{ name: 'Planche lean máximo', sets: '6 × 10s' }, { name: 'Pseudo planche push-up', sets: '5 × 8' }, { name: 'Tuck planche hold', sets: '5 × 5s' }] },
      { week: 'SEMANA 5-10', exercises: [{ name: 'Advanced tuck planche', sets: '6 × 5s' }, { name: 'Tuck planche push-up', sets: '4 × 5' }, { name: 'Straddle planche lean', sets: '5 × 10s' }] },
      { week: 'SEMANA 11-20', exercises: [{ name: 'Straddle planche hold', sets: '5 × 3s' }, { name: 'Straddle planche push-up', sets: '4 × 3' }, { name: 'Full planche lean', sets: '6 × 10s' }] },
      { week: 'SEMANA 20+', exercises: [{ name: 'Full planche hold', sets: '5 × 3-10s' }, { name: 'Planche push-up', sets: '3 × 3' }, { name: 'Maltese progressions', sets: '4 × 5s' }] }
    ]
  },
  {
    id: 'onearm',
    name: 'One Arm Pull-up',
    icon: '☝️',
    level: 'elite',
    levelLabel: 'ELITE',
    desc: 'O One Arm Pull-up é considerado por muitos o máximo da força de pulling relativa ao peso corporal. Requer anos de foundation e força de 1,5x a 2x o peso corporal.',
    focus: 'Dorsal unilateral, Bíceps, Rotadores, Core',
    targetHold: '1–5 reps completas',
    weeklyTime: '20 min/dia, 5×/semana',
    program: [
      { week: 'SEMANA 1-4', exercises: [{ name: 'Weighted pull-up (20kg+)', sets: '5 × 3' }, { name: 'Archer pull-up', sets: '5 × 3 cada' }, { name: 'One arm dead hang', sets: '5 × 10s' }] },
      { week: 'SEMANA 5-10', exercises: [{ name: 'One arm chin-up com elástico', sets: '6 × 3 cada' }, { name: 'Archer pull-up (mão em punho)', sets: '5 × 3' }, { name: 'One arm negative (5s)', sets: '5 × 3' }] },
      { week: 'SEMANA 11-20', exercises: [{ name: 'One arm pull-up parcial', sets: '5 × 3 cada' }, { name: 'Typewriter pull-up', sets: '4 × 4' }, { name: 'Assisted OA pull-up (2 dedos)', sets: '5 × 3' }] },
      { week: 'SEMANA 20+', exercises: [{ name: 'One arm pull-up completo', sets: '5 × 1-3 cada' }, { name: 'One arm chin-up livre', sets: '4 × 2' }, { name: 'OA slow negative', sets: '3 × 3' }] }
    ]
  }
];

/* ===== STATE ===== */
let currentDay = 0;
let workoutActive = false;
let woExerciseIdx = 0;
let woTimerRunning = false;
let woSeconds = 0;
let woInterval = null;

// Stopwatch
let swRunning = false, swMs = 0, swInterval = null, swLaps = [];
// Countdown
let cdRunning = false, cdSeconds = 300, cdInterval = null;
// Interval
let ivRunning = false, ivInterval = null, ivCurrentSeconds = 0, ivCurrentRound = 1, ivIsWork = true;
// Rest
let restRunning = false, restSeconds = 90, restInterval = null;

/* ===== INIT ===== */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('splash').classList.add('hidden');
  }, 2400);

  // Nav
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const page = btn.dataset.page;
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.getElementById('page-' + page).classList.add('active');
      if (page === 'treinos') initTreinos();
      if (page === 'skills') initSkills();
    });
  });

  // Timer tabs
  document.querySelectorAll('.ttab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ttab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.timer-panel').forEach(p => p.classList.remove('active'));
      document.getElementById('timer-' + btn.dataset.timer).classList.add('active');
    });
  });

  initHome();
  initProgress();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
});

/* ===== HOME ===== */
function initHome() {
  const dayNames = ['Segunda-Feira','Terça-Feira','Quarta-Feira','Quinta-Feira','Sexta-Feira','Sábado','Domingo'];
  const today = new Date().getDay();
  const mappedDay = today === 0 ? 6 : today - 1;
  const dayIdx = Math.min(mappedDay, DAYS.length - 1);
  
  document.getElementById('today-day-label').textContent = DAYS[dayIdx].name;
  const preview = document.getElementById('today-preview');
  preview.innerHTML = DAYS[dayIdx].exercises.map(ex => exerciseCardHTML(ex, dayIdx)).join('');
}

function exerciseCardHTML(ex, dayIdx) {
  return `
    <div class="exercise-card" onclick="openExerciseModal(${JSON.stringify(ex).replace(/"/g,'&quot;')})">
      <div class="ex-icon">${ex.icon}</div>
      <div class="ex-info">
        <div class="ex-name">${ex.name}</div>
        <div class="ex-meta">${ex.sets} séries × ${ex.reps} · Descanso: ${ex.rest}</div>
      </div>
      <span class="ex-tag ${ex.tag}">${ex.tagLabel}</span>
    </div>
  `;
}

/* ===== TREINOS ===== */
function initTreinos() {
  const tabs = document.getElementById('day-tabs');
  tabs.innerHTML = DAYS.map((d, i) => `
    <button class="dtab ${i===0?'active':''}" onclick="selectDay(${i})">${d.emoji} ${d.name.split('-')[0]}</button>
  `).join('');
  selectDay(0);
}

function selectDay(idx) {
  currentDay = idx;
  document.querySelectorAll('.dtab').forEach((t,i) => t.classList.toggle('active', i===idx));
  const d = DAYS[idx];
  const det = document.getElementById('workout-detail');
  det.innerHTML = `
    <div class="workout-meta">
      <div class="wm-item"><strong>${d.time}</strong><span>Duração</span></div>
      <div class="wm-item"><strong>${d.level}</strong><span>Nível</span></div>
      <div class="wm-item"><strong>${d.exercises.length}</strong><span>Exercícios</span></div>
      <div class="wm-item"><strong>${d.focus}</strong><span>Foco</span></div>
    </div>
    <button class="start-workout-btn" onclick="startWorkout(${idx})">▶ INICIAR TREINO</button>
    ${d.exercises.map(ex => exerciseCardHTML(ex, idx)).join('')}
  `;
}

function startTodayWorkout() {
  const today = new Date().getDay();
  const mappedDay = today === 0 ? 6 : today - 1;
  const dayIdx = Math.min(mappedDay, DAYS.length - 1);
  startWorkout(dayIdx);
}

function startWorkout(dayIdx) {
  currentDay = dayIdx;
  woExerciseIdx = 0;
  workoutActive = true;
  document.getElementById('workout-overlay').classList.remove('hidden');
  document.getElementById('wo-day-title').textContent = DAYS[dayIdx].name;
  renderWoExercise();
}

function renderWoExercise() {
  const d = DAYS[currentDay];
  const ex = d.exercises[woExerciseIdx];
  woTimerReset();
  document.getElementById('wo-progress-text').textContent = `${woExerciseIdx+1} / ${d.exercises.length}`;
  document.getElementById('wo-img').textContent = ex.icon;
  document.getElementById('wo-name').textContent = ex.name;
  document.getElementById('wo-meta').textContent = `${ex.sets} séries × ${ex.reps}`;
  document.getElementById('wo-focus').textContent = '🎯 ' + ex.focus;
  document.getElementById('wo-rest').textContent = '😮‍💨 Descanso: ' + ex.rest;
}

function closeWorkout() {
  document.getElementById('workout-overlay').classList.add('hidden');
  workoutActive = false;
  woTimerReset();
  // Save progress
  saveProgress(DAYS[currentDay].name);
}

function woNext() {
  if (woExerciseIdx < DAYS[currentDay].exercises.length - 1) {
    woExerciseIdx++;
    renderWoExercise();
  } else {
    // Done
    saveProgress(DAYS[currentDay].name);
    closeWorkout();
    alert('🏆 Treino concluído! Excelente trabalho!');
  }
}

function woPrev() {
  if (woExerciseIdx > 0) { woExerciseIdx--; renderWoExercise(); }
}

/* Wo Timer */
function woTimerToggle() {
  const btn = document.getElementById('wo-timer-btn');
  if (!woTimerRunning) {
    woTimerRunning = true;
    btn.textContent = '⏸';
    woInterval = setInterval(() => {
      woSeconds++;
      document.getElementById('wo-clock').textContent = formatTime(woSeconds);
    }, 1000);
  } else {
    woTimerRunning = false;
    btn.textContent = '▶';
    clearInterval(woInterval);
  }
}
function woTimerReset() {
  woTimerRunning = false;
  clearInterval(woInterval);
  woSeconds = 0;
  document.getElementById('wo-clock').textContent = '00:00';
  document.getElementById('wo-timer-btn').textContent = '▶';
}

/* ===== SKILLS ===== */
function initSkills() {
  const grid = document.getElementById('skills-list');
  grid.innerHTML = SKILLS.map(s => `
    <div class="skill-card" onclick="openSkill('${s.id}')">
      <div class="skill-icon">${s.icon}</div>
      <div class="skill-name">${s.name}</div>
      <span class="skill-level level-${s.level}">${s.levelLabel}</span>
    </div>
  `).join('');
}

function openSkill(id) {
  const s = SKILLS.find(x => x.id === id);
  const det = document.getElementById('skill-detail');
  document.getElementById('skills-list').style.display = 'none';
  det.classList.remove('hidden');
  det.innerHTML = `
    <button class="sd-back" onclick="closeSkill()">← Voltar</button>
    <div class="sd-header">
      <div class="sd-icon">${s.icon}</div>
      <div>
        <div class="sd-title">${s.name}</div>
        <div class="sd-level"><span class="skill-level level-${s.level}">${s.levelLabel}</span></div>
      </div>
    </div>
    <p class="sd-desc">${s.desc}</p>
    <div class="workout-meta" style="margin-bottom:1rem">
      <div class="wm-item"><strong>${s.focus.split(',')[0]}</strong><span>Músculos principais</span></div>
      <div class="wm-item"><strong>${s.targetHold}</strong><span>Meta</span></div>
      <div class="wm-item"><strong>${s.weeklyTime}</strong><span>Frequência</span></div>
    </div>
    <div class="section-title">PROGRAMA 15–20 MIN/DIA</div>
    ${s.program.map(b => `
      <div class="program-block">
        <div class="pb-week">${b.week}</div>
        ${b.exercises.map(e => `
          <div class="pb-exercise">
            <span>${e.name}</span>
            <span class="pb-sets">${e.sets}</span>
          </div>
        `).join('')}
      </div>
    `).join('')}
  `;
}

function closeSkill() {
  document.getElementById('skills-list').style.display = 'grid';
  document.getElementById('skill-detail').classList.add('hidden');
}

/* ===== MODAL ===== */
function openExerciseModal(ex) {
  const content = document.getElementById('modal-content');
  content.innerHTML = `
    <div class="modal-ex-img">${ex.icon}</div>
    <div class="modal-ex-name">${ex.name}</div>
    <div class="modal-tag-row">
      <span class="ex-tag ${ex.tag}">${ex.tagLabel}</span>
      <span class="ex-tag">${ex.difficulty}</span>
    </div>
    <div class="modal-detail-grid">
      <div class="mdg-item"><span>Séries × Reps</span><strong>${ex.sets} × ${ex.reps}</strong></div>
      <div class="mdg-item"><span>Descanso</span><strong>${ex.rest}</strong></div>
      <div class="mdg-item" style="grid-column:span 2"><span>Foco muscular</span><strong>${ex.focus}</strong></div>
    </div>
    <div class="modal-section">
      <h4>Como fazer</h4>
      <p>${ex.desc}</p>
    </div>
    <div class="modal-section">
      <h4>Dicas de execução</h4>
      ${ex.cues.map(c => `<p>• ${c}</p>`).join('')}
    </div>
    <div class="modal-section">
      <h4>Como evoluir</h4>
      <p>${ex.progression}</p>
    </div>
  `;
  document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

/* ===== STOPWATCH ===== */
function swToggle() {
  const btn = document.getElementById('sw-start');
  if (!swRunning) {
    swRunning = true; btn.textContent = 'PAUSE';
    const start = Date.now() - swMs;
    swInterval = setInterval(() => {
      swMs = Date.now() - start;
      document.getElementById('sw-display').textContent = formatStopwatch(swMs);
    }, 100);
  } else {
    swRunning = false; btn.textContent = 'START';
    clearInterval(swInterval);
  }
}
function swLap() {
  if (!swRunning) return;
  swLaps.push(swMs);
  const box = document.getElementById('sw-laps');
  const n = swLaps.length;
  const prev = n > 1 ? swLaps[n-2] : 0;
  box.innerHTML = `<div class="lap-item"><span>Lap ${n}</span><span>${formatStopwatch(swMs - prev)}</span></div>` + box.innerHTML;
}
function swReset() {
  swRunning = false; clearInterval(swInterval);
  swMs = 0; swLaps = [];
  document.getElementById('sw-display').textContent = '00:00.0';
  document.getElementById('sw-start').textContent = 'START';
  document.getElementById('sw-laps').innerHTML = '';
}

/* ===== COUNTDOWN ===== */
function setCd(s) { cdReset(); cdSeconds = s; document.getElementById('cd-display').textContent = formatTime(s); }
function cdToggle() {
  const btn = document.getElementById('cd-start');
  if (!cdRunning) {
    cdRunning = true; btn.textContent = 'PAUSE';
    cdInterval = setInterval(() => {
      cdSeconds--;
      document.getElementById('cd-display').textContent = formatTime(cdSeconds);
      if (cdSeconds <= 0) { cdReset(); playBeep(); }
    }, 1000);
  } else {
    cdRunning = false; btn.textContent = 'START';
    clearInterval(cdInterval);
  }
}
function cdReset() {
  cdRunning = false; clearInterval(cdInterval);
  cdSeconds = 300;
  document.getElementById('cd-display').textContent = formatTime(cdSeconds);
  document.getElementById('cd-start').textContent = 'START';
}

/* ===== INTERVAL ===== */
function ivToggle() {
  const btn = document.getElementById('iv-start');
  if (!ivRunning) {
    ivRunning = true; btn.textContent = 'PAUSE';
    const work = parseInt(document.getElementById('iv-work').value);
    const rest = parseInt(document.getElementById('iv-rest').value);
    const rounds = parseInt(document.getElementById('iv-rounds').value);
    if (!ivCurrentSeconds) { ivCurrentSeconds = work; ivCurrentRound = 1; ivIsWork = true; }
    ivInterval = setInterval(() => {
      ivCurrentSeconds--;
      document.getElementById('iv-display').textContent = formatTime(ivCurrentSeconds);
      const info = document.getElementById('iv-info');
      info.textContent = `Round ${ivCurrentRound} / ${rounds} — ${ivIsWork?'TRABALHO':'DESCANSO'}`;
      info.className = 'iv-info ' + (ivIsWork ? 'work-phase' : 'rest-phase');
      if (ivCurrentSeconds <= 0) {
        playBeep();
        if (ivIsWork) { ivIsWork = false; ivCurrentSeconds = rest; }
        else {
          ivCurrentRound++;
          if (ivCurrentRound > rounds) { ivReset(); alert('✅ Intervalado completo!'); return; }
          ivIsWork = true; ivCurrentSeconds = work;
        }
      }
    }, 1000);
  } else {
    ivRunning = false; btn.textContent = 'START';
    clearInterval(ivInterval);
  }
}
function ivReset() {
  ivRunning = false; clearInterval(ivInterval); ivCurrentSeconds = 0; ivCurrentRound = 1; ivIsWork = true;
  const work = parseInt(document.getElementById('iv-work').value);
  document.getElementById('iv-display').textContent = formatTime(work);
  document.getElementById('iv-info').textContent = 'Round 1 — TRABALHO';
  document.getElementById('iv-start').textContent = 'START';
}

/* ===== REST TIMER ===== */
function setRest(s) { restReset(); restSeconds = s; document.getElementById('rest-display').textContent = formatTime(s); }
function restToggle() {
  const btn = document.getElementById('rest-start');
  if (!restRunning) {
    restRunning = true; btn.textContent = 'PAUSE';
    restInterval = setInterval(() => {
      restSeconds--;
      document.getElementById('rest-display').textContent = formatTime(restSeconds);
      if (restSeconds <= 0) { restReset(); playBeep(); }
    }, 1000);
  } else {
    restRunning = false; btn.textContent = 'START';
    clearInterval(restInterval);
  }
}
function restReset() {
  restRunning = false; clearInterval(restInterval); restSeconds = 90;
  document.getElementById('rest-display').textContent = formatTime(restSeconds);
  document.getElementById('rest-start').textContent = 'START';
}

/* ===== PROGRESS ===== */
function saveProgress(dayName) {
  const history = JSON.parse(localStorage.getItem('cal_history') || '[]');
  history.unshift({ day: dayName, date: new Date().toLocaleDateString('pt-BR'), ts: Date.now() });
  localStorage.setItem('cal_history', JSON.stringify(history.slice(0, 100)));
  initProgress();
}

function initProgress() {
  const history = JSON.parse(localStorage.getItem('cal_history') || '[]');
  const weeks = Math.ceil(history.length / 6);
  const streak = calcStreak(history);
  document.getElementById('progress-summary').innerHTML = `
    <div class="ps-card"><div class="ps-num">${history.length}</div><div class="ps-label">TREINOS</div></div>
    <div class="ps-card"><div class="ps-num">${streak}</div><div class="ps-label">STREAK</div></div>
    <div class="ps-card"><div class="ps-num">${weeks}</div><div class="ps-label">SEMANAS</div></div>
  `;
  const hist = document.getElementById('progress-history');
  if (!history.length) { hist.innerHTML = '<p style="color:var(--text2);font-size:.9rem">Nenhum treino registrado ainda.</p>'; return; }
  hist.innerHTML = history.map(h => `
    <div class="history-item">
      <div><div class="hi-name">${h.day}</div><div class="hi-date">${h.date}</div></div>
      <span class="hi-badge">✓ Concluído</span>
    </div>
  `).join('');
}

function calcStreak(history) {
  if (!history.length) return 0;
  let streak = 1;
  for (let i = 1; i < history.length; i++) {
    const a = new Date(history[i-1].ts);
    const b = new Date(history[i].ts);
    const diff = Math.round((a - b) / 86400000);
    if (diff <= 2) streak++;
    else break;
  }
  return streak;
}

function clearProgress() {
  if (confirm('Limpar todo o histórico?')) {
    localStorage.removeItem('cal_history');
    initProgress();
  }
}

/* ===== UTILS ===== */
function formatTime(s) {
  const m = Math.floor(Math.abs(s) / 60);
  const sec = Math.abs(s) % 60;
  return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
}
function formatStopwatch(ms) {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const t = Math.floor((ms % 1000) / 100);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${t}`;
}
function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = 880; g.gain.setValueAtTime(0.5, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    o.start(); o.stop(ctx.currentTime + 0.5);
  } catch(e) {}
}
