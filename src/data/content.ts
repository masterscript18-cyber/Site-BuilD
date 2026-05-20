import { Section } from '../store';

type RoomData = {
  title: string;
  subtitle: string;
  content: string[];
  features?: { title: string; desc: string }[];
};

export const presentations: Partial<Record<Section, RoomData>> = {
  intro: {
    title: 'Apresentação',
    subtitle: 'Conheça quem constrói a nossa visão.',
    content: [
      'Bem-vindo à BuilD. Uma agência que transforma experiências e marcas através do design, tecnologia e narrativa. Nossa jornada começa com mentes dedicadas a criar o extraordinário.',
      'Carla Brasil lidera nossa visão de design com uma perspectiva única sobre o espaço e a forma. Sua experiência fundamenta nossa estética arquitetônica e minimalista.',
      'Leonardo Gudel, especialista em Storytelling para marcas, transforma produtos e serviços em jornadas emocionantes. Cada projeto é uma história que merece ser contada de maneira inesquecível, conectando a essência da marca diretamente com o público.'
    ],
    features: [
      { title: 'Storytelling Imersivo', desc: 'Narrativas construídas para engajar, inspirar e transformar a percepção da sua marca pelo mundo.' },
      { title: 'Visão Minimalista', desc: 'Acreditamos que a verdadeira elegância reside na simplicidade, removendo o ruído para focar na essência.' }
    ]
  },
  agency: {
    title: 'BuilD.Agency',
    subtitle: 'Nossa divisão de Design de Interiores (Antiga Brasil Design).',
    content: [
      'A BuilD.Agency nasce da evolução natural da Brasil Design, trazendo a mesma excelência com uma abordagem renovada.',
      'Aqui, o design de interiores encontra a vanguarda da arquitetura e da funcionalidade. Transformamos espaços físicos em experiências memoráveis, aliando estética, conforto e inovação de ponta.'
    ],
    features: [
      { title: 'Consultoria Estratégica', desc: 'Planejamento e visão de longo prazo para espaços residenciais e corporativos.' },
      { title: 'Design de Interiores', desc: 'Ambientação luxuosa e minimalista, focada na experiência do usuário.' }
    ]
  },
  design: {
    title: 'BuilD.design',
    subtitle: 'Estúdio de Criação e Branding.',
    content: [
      'Nossa vertical focada em design de produto, criação de marcas e identidades visuais de alta performance.',
      'Desenvolvemos linguagens visuais consistentes que traduzem histórias complexas em designs simples, marcantes e atemporais.'
    ]
  },
  studio: {
    title: 'BuilD.Studio',
    subtitle: 'Experiências interativas e mobiliário (Antiga e-movel).',
    content: [
      'A e-movel amadureceu e se transformou na BuilD.Studio.',
      'Uma divisão especializada na materialização da nossa visão através de mobiliário autoral, design de produto e experiências táteis de alto padrão tecnológico e estético.'
    ]
  },
  creative: {
    title: 'BuilD.Creative',
    subtitle: 'Inteligência Artificial para o mercado imobiliário e muito mais.',
    content: [
      'BuilDesign AI é nossa plataforma de inteligência artificial focada na criação de campanhas publicitárias em escala.',
      'Profissionais e equipes de vendas imobiliárias podem criar peças incríveis para Instagram, Facebook, YouTube e outras redes em minutos. Basta subir o book de imagens e a nossa IA gera variações de criativos automaticamente, respeitando o padrão visual de cada empreendimento.'
    ],
    features: [
      { title: 'Automação Publicitária', desc: 'Gere criativos em massa com qualidade de agência sem esforço manual.' },
      { title: 'Integração Social', desc: 'Publique e agende campanhas diretamente para suas redes sociais a partir da plataforma.' }
    ]
  }
};
