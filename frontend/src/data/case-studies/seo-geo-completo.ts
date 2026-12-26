import type { CaseStudy } from '../caseStudies';

const study: CaseStudy = {
  slug: 'seo-geo-completo',
  languages: ['Python', 'Markdown'],
  coauthors: [],
  articles: [
    {
      pt: {
        slug: 'o-seo-perfeito-nao-existe-o-que-sobrou-depois-de-checar-as-fontes',
        title: 'O SEO perfeito não existe: o que sobrou depois de checar as fontes',
      },
      en: {
        slug: 'perfect-seo-does-not-exist-what-was-left-after-checking-sources',
        title: "Perfect SEO doesn't exist: what was left after checking the sources",
      },
    },
  ],
  pt: {
    seoTitle: 'seo-geo-completo: skill de SEO e GEO para o Claude',
    seoDescription: 'Estudo de caso de uma skill de código aberto para o Claude que separa regras de SEO e GEO com fonte oficial do que é só prática de mercado.',
    sections: [
      {
        heading: 'O problema',
        paragraphs: [
          'Muito do que se diz sobre SEO, e mais ainda sobre busca com IA, não tem fonte. Eu queria uma skill em que o Claude soubesse o que é confirmado, o que prejudica e o que é só sugestão.',
        ],
      },
      {
        heading: 'Três blocos',
        items: [
          'Obrigatório: o que buscador, fornecedor do robô ou protocolo confirmam.',
          'Proibido: o que prejudica, engana ou não funciona.',
          'Sugestão: comunidade, estudos, testes e sites grandes, usada como desempate.',
        ],
      },
      {
        heading: 'Como foi feita',
        paragraphs: [
          'A pesquisa, a redação e os testes foram feitos com o Claude, a meu pedido e sob minha direção. O processo, as fontes e o que não foi verificado estão documentados no repositório.',
        ],
      },
      {
        heading: 'Scripts',
        paragraphs: [
          'Dois scripts em Python, sem bibliotecas extras: um audita um site no ar ou o HTML gerado antes do deploy, e outro envia ao IndexNow só o que mudou.',
        ],
      },
      {
        heading: 'Limites',
        paragraphs: [
          'Regras de busca mudam, e cumprir tudo não garante indexação, posição nem citação por IA. A skill foi testada apenas com o Claude.',
        ],
      },
    ],
  },
  en: {
    seoTitle: 'seo-geo-completo: an SEO and GEO skill for Claude',
    seoDescription: 'Case study of an open source Claude skill that separates SEO and GEO rules backed by official sources from mere market practice.',
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Much of what is said about SEO, and even more about AI search, has no source. I wanted a skill in which Claude knows what is confirmed, what does harm and what is just a suggestion.',
        ],
      },
      {
        heading: 'Three blocks',
        items: [
          'Required: what a search engine, a crawler vendor or a protocol confirms.',
          'Forbidden: what does harm, deceives or does not work.',
          'Suggested: community, studies, tests and large sites, used as a tiebreaker.',
        ],
      },
      {
        heading: 'How it was made',
        paragraphs: [
          'The research, writing and tests were done with Claude, at my request and under my direction. The process, the sources and what was not verified are documented in the repository.',
        ],
      },
      {
        heading: 'Scripts',
        paragraphs: [
          'Two Python scripts with no extra libraries: one audits a live site or the HTML built before deploy, and the other sends IndexNow only what changed.',
        ],
      },
      {
        heading: 'Limits',
        paragraphs: [
          'Search rules change, and following all of them does not guarantee indexing, ranking or citation by AI. The skill was only tested with Claude.',
        ],
      },
    ],
  },
};

export default study;
