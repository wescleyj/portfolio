import type { CaseStudy } from '../caseStudies';

const study: CaseStudy = {
  slug: 'blunderlog',
  languages: ['Dart'],
  coauthors: [],
  articles: [
    {
      pt: {
        slug: 'blunderlog-o-app-que-transforma-seus-erros-de-xadrez-em-treino',
        title: 'Blunderlog: o app que transforma seus erros de xadrez em treino',
      },
      en: {
        slug: 'blunderlog-the-app-that-turns-your-chess-mistakes-into-practice',
        title: 'Blunderlog: the app that turns your chess mistakes into practice',
      },
    },
  ],
  pt: {
    seoTitle: 'Blunderlog: app de xadrez que treina os seus erros',
    seoDescription: 'Estudo de caso do Blunderlog: app Android em Flutter que analisa partidas com o Stockfish no celular e transforma erros repetidos em flashcards.',
    sections: [
      {
        heading: 'O problema',
        paragraphs: [
          'A análise comum mostra os erros de uma partida e para aí. Eu queria juntar os erros de muitas partidas, saber quais mais se repetem e treinar em cima deles.',
        ],
      },
      {
        heading: 'Do computador para o celular',
        paragraphs: [
          'A primeira versão era um app web para rodar no meu próprio computador. A atual é um app de Android: a pessoa digita o usuário do Chess.com ou do Lichess e a análise acontece no aparelho, sem cadastro e sem servidor meu.',
        ],
      },
      {
        heading: 'Como funciona',
        items: [
          'O app baixa as partidas públicas e analisa com o Stockfish as 30 mais recentes (dá para aumentar até 100).',
          'Um erro é medido pela queda na chance de vitória, com a mesma régua do Lichess, e classificado por tipo: peça pendurada, ameaça ignorada, mate permitido e outros.',
          'Os erros recentes pesam mais; um erro que você parou de cometer perde peso até sair da lista.',
          'Cada erro vira um flashcard com a posição da sua partida, revisado com o algoritmo FSRS.',
        ],
      },
      {
        heading: 'Decisões',
        paragraphs: [
          'O Stockfish decide o que é erro. Quando há mais de um lance bom, a rede Maia, treinada com partidas de pessoas, escolhe o que alguém do seu nível mais provavelmente faria. O app só pede permissão de internet, e as análises ficam no aparelho.',
        ],
      },
      {
        heading: 'Testes e limites',
        paragraphs: [
          'Há testes de importação, análise e telas, além de um que toca, arrasta e volta ao acaso com a rede falhando. Eles rodam no computador, não em um aparelho Android. O código é aberto sob GPL-3.0 e não há versão para iPhone.',
        ],
      },
    ],
  },
  en: {
    seoTitle: 'Blunderlog: a chess app that trains your mistakes',
    seoDescription: 'Blunderlog case study: a Flutter Android app that analyzes games with Stockfish on the phone and turns recurring mistakes into flashcards.',
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'A usual game review shows the mistakes of one game and stops there. I wanted to gather mistakes across many games, find which ones repeat the most and train on them.',
        ],
      },
      {
        heading: 'From the computer to the phone',
        paragraphs: [
          'The first version was a web app to run on my own computer. The current one is an Android app: you type your Chess.com or Lichess username and the analysis happens on the device, with no sign-up and no server of mine.',
        ],
      },
      {
        heading: 'How it works',
        items: [
          'The app downloads your public games and analyzes the 30 most recent ones with Stockfish (up to 100 if you choose).',
          'A mistake is measured by the drop in winning chances, on the same scale Lichess uses, and classified by type: hanging piece, ignored threat, allowed mate and others.',
          'Recent mistakes weigh more; one you stopped making loses weight until it leaves the list.',
          'Each mistake becomes a flashcard with the position from your own game, scheduled with the FSRS algorithm.',
        ],
      },
      {
        heading: 'Decisions',
        paragraphs: [
          'Stockfish decides what a mistake is. When there is more than one good move, the Maia network, trained on human games, picks the one a player at your level would most likely make. The app only asks for internet permission, and analyses stay on the device.',
        ],
      },
      {
        heading: 'Tests and limits',
        paragraphs: [
          'There are tests for import, analysis and screens, plus one that taps, drags and goes back at random while the network fails. They run on a computer, not on an Android device. The code is open under GPL-3.0 and there is no iPhone version.',
        ],
      },
    ],
  },
};

export default study;
