
import { Category, Tutorial } from './types';

export const TUTORIALS: Tutorial[] = [
  {
    id: '1',
    category: Category.SAFETY,
    title: 'Cuidado com o Golpe do PIX',
    description: 'Aprenda a identificar pedidos falsos de dinheiro.',
    steps: [
      'Nunca transfira dinheiro para parentes que pedem ajuda por um número novo.',
      'Ligue para a pessoa no número antigo para confirmar se é ela mesmo.',
      'Desconfie de promoções boas demais ou prêmios inesperados.',
      'Lembre-se: O banco nunca pede sua senha por mensagem.'
    ],
    icon: '🛡️'
  },
  {
    id: '11',
    category: Category.SAFETY,
    title: 'Compras Online com Segurança',
    description: 'Dicas para comprar sem medo em sites e aplicativos.',
    steps: [
      'Use apenas sites conhecidos e grandes (como Magalu, Amazon ou Mercado Livre).',
      'Confira se há um desenho de um Cadeado fechado ao lado do nome do site.',
      'Desconfie de preços excessivamente baixos em redes sociais.',
      'Prefira usar o "Cartão Virtual" do seu banco para compras na internet.'
    ],
    icon: '🛒'
  },
  {
    id: '2',
    category: Category.COMMUNICATION,
    title: 'Chamada de Vídeo no WhatsApp',
    description: 'Como ver seus netos e amigos pelo celular.',
    steps: [
      'Abra a conversa da pessoa com quem você quer falar.',
      'Toque no desenho da Câmera no canto de cima, à direita.',
      'Segure o celular na altura do rosto para eles te verem bem.',
      'Para encerrar, aperte o botão vermelho redondo.'
    ],
    icon: '📱'
  },
  {
    id: '9',
    category: Category.COMMUNICATION,
    title: 'Como usar o Facebook',
    description: 'Veja fotos da família e reencontre amigos de infância.',
    steps: [
      'Abra o aplicativo azul com a letra "f" branca.',
      'Para ver as fotos, deslize o dedo na tela de baixo para cima.',
      'Toque no botão "Curtir" (o joinha) para mostrar que gostou de uma foto.',
      'Use a "Lupa" no topo da tela para pesquisar o nome de um amigo.'
    ],
    icon: '👥'
  },
  {
    id: '5',
    category: Category.COMMUNICATION,
    title: 'Como Mandar um Áudio',
    description: 'Fale ao invés de digitar para ser mais rápido.',
    steps: [
      'Dentro da conversa, procure o desenho de um Microfone embaixo.',
      'Mantenha o dedo apertado no microfone enquanto fala.',
      'Solte o dedo para enviar o áudio quando terminar.',
      'Se quiser cancelar enquanto fala, arraste o dedo para o lado esquerdo.'
    ],
    icon: '🎙️'
  },
  {
    id: '3',
    category: Category.BASICS,
    title: 'Como Usar o Wi-Fi',
    description: 'Conecte-se à internet sem gastar seus créditos.',
    steps: [
      'Deslize o dedo do topo da tela para baixo duas vezes.',
      'Toque no ícone que parece um leque (Wi-Fi).',
      'Escolha o nome da rede da sua casa.',
      'Peça a senha para um familiar e toque em Conectar.'
    ],
    icon: '🌐'
  },
  {
    id: '6',
    category: Category.BASICS,
    title: 'Ligar a Lanterna',
    description: 'Ilumine o caminho em lugares escuros.',
    steps: [
      'Deslize o dedo do topo da tela para baixo.',
      'Procure o desenho de uma lanterna pequena.',
      'Toque uma vez para ligar e outra para desligar.',
      'Cuidado: se esquecer ligada, a bateria acaba mais rápido!'
    ],
    icon: '🔦'
  },
  {
    id: '4',
    category: Category.SAFETY,
    title: 'O Golpe do Falso 0800',
    description: 'Mensagens falsas sobre compras no seu cartão.',
    steps: [
      'Você recebe um SMS dizendo que uma compra cara foi aprovada.',
      'A mensagem pede para ligar num número 0800 se você não reconhece.',
      'NÃO LIGUE! Isso é um truque para roubar sua conta.',
      'Abra o aplicativo oficial do seu banco ou vá ao caixa eletrônico conferir.'
    ],
    icon: '🏦'
  },
  {
    id: '7',
    category: Category.ENTERTAINMENT,
    title: 'Ver Vídeos no YouTube',
    description: 'Assista missas, receitas e notícias de graça.',
    steps: [
      'Abra o aplicativo que tem um triângulo branco dentro de um quadrado vermelho.',
      'Toque na Lupa no canto de cima para pesquisar.',
      'Escreva o que quer ver (ex: "Receita de bolo de fubá").',
      'Toque na imagem do vídeo para ele começar a passar.'
    ],
    icon: '📺'
  },
  {
    id: '10',
    category: Category.ENTERTAINMENT,
    title: 'Explorar o Instagram',
    description: 'Veja fotos bonitas e vídeos curtos de viagens e culinária.',
    steps: [
      'Abra o aplicativo colorido que parece uma câmera quadrada.',
      'Toque na "Casinha" no canto de baixo para ver fotos de quem você segue.',
      'Toque duas vezes rápido no meio de uma foto para dar um "Coração".',
      'Para ver vídeos engraçados, toque no ícone que parece um rolo de filme.'
    ],
    icon: '📸'
  },
  {
    id: '8',
    category: Category.BASICS,
    title: 'Ver suas Fotos (Galeria)',
    description: 'Onde encontrar as fotos que te mandam.',
    steps: [
      'Procure o ícone chamado "Galeria" ou "Fotos" na tela inicial.',
      'Toque na pasta "WhatsApp Images" para ver fotos que recebeu.',
      'Para ver mais perto, toque na foto desejada.',
      'Use dois dedos na tela, afastando-os, para dar zoom na imagem.'
    ],
    icon: '🖼️'
  }
];
