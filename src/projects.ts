import { ProjectBoard } from './domain/project-board.mjs';

export type ProjectCategory = 'Enjoy' | 'Study' | 'Create';

export type Project = {
  title: string;
  category: ProjectCategory;
  image: string;
  url: string;
};

// 既存のデータを TypeScript 化（画像はルート相対に変更せず、従来パス互換のため先頭に ./ を付与）
export const projects: Project[] = [
  {
    title: 'ランニング',
    category: 'Enjoy',
    image: './images/thumbs/running.svg',
    url: './articles/enjoy/running/',
  },

  {
    title: 'Bio',
    category: 'Enjoy',
    image: './images/thumbs/biography.svg',
    url: './articles/enjoy/biography/',
  },
  {
    title: '色彩',
    category: 'Study',
    image: './images/thumbs/color.svg',
    url: './articles/study/color/',
  },

  {
    title: 'note',
    category: 'Create',
    image: './images/thumbs/note.svg',
    url: './articles/create/note/',
  },
  {
    title: 'クラゲ',
    category: 'Enjoy',
    image: './images/thumbs/jellyfish.svg',
    url: './articles/enjoy/jellyfish/',
  },
  {
    title: '旅行',
    category: 'Enjoy',
    image: './images/thumbs/travel.svg',
    url: './articles/enjoy/travel/',
  },
  {
    title: 'プログラミング',
    category: 'Create',
    image: './images/thumbs/programming.svg',
    url: './articles/create/programming/',
  },
  {
    title: 'YouTube',
    category: 'Create',
    image: './images/thumbs/youtube.svg',
    url: './articles/create/youtube/',
  },
  {
    title: '手塚治虫文庫全集',
    category: 'Enjoy',
    image: './images/thumbs/tezuka-zenshu.svg',
    url: './articles/enjoy/tezuka-zenshu/',
  },

  {
    title: '作りたい料理',
    category: 'Enjoy',
    image: './images/thumbs/cooking.svg',
    url: './articles/enjoy/cooking/',
  },
  {
    title: '読書',
    category: 'Enjoy',
    image: './images/thumbs/yomu-kamo.svg',
    url: './articles/enjoy/reading/',
  },
  {
    title: '謎解き',
    category: 'Enjoy',
    image: './images/thumbs/shinjuku-chronowalk.svg',
    url: './articles/enjoy/mystery/',
  },
  {
    title: '美術館',
    category: 'Enjoy',
    image: './images/thumbs/pocket-museum.svg',
    url: './articles/enjoy/museum/',
  },
  {
    title: '投資',
    category: 'Enjoy',
    image: './images/thumbs/quant-ops.svg',
    url: './articles/enjoy/investing/',
  },
  {
    title: 'AI',
    category: 'Enjoy',
    image: './images/thumbs/claude-automation.svg',
    url: './articles/enjoy/ai/',
  },
  {
    title: '資格',
    category: 'Study',
    image: './images/thumbs/certs.svg',
    url: './articles/study/certs/',
  },
  {
    title: '野球',
    category: 'Enjoy',
    image: './images/thumbs/baseball.svg',
    url: './articles/enjoy/baseball/',
  },
];

export function shuffleArray<T>(input: readonly T[]): T[] {
  return ProjectBoard.shuffle(input);
}
