'use client';

import { type ReactNode, useState } from 'react';

import type { TPost } from '@/entities/post';

import styles from '../../styles/pages/blog.module.css';

type TTopic = TPost['topic'] | 'all';

type TBlogFilterProps = {
  cards: { topic: TPost['topic']; card: ReactNode }[];
};

const topics: Record<TTopic, string> = {
  all: 'Все статьи',
  design: 'Проект и монтаж',
  air: 'Вентиляция и воздух',
  cooling: 'Кондиционеры',
  care: 'Обслуживание',
};

export const BlogFilter = ({ cards }: TBlogFilterProps) => {
  const [active, setActive] = useState<TTopic>('all');
  const select = (topic: TTopic) => cards.filter((item) => topic === 'all' || item.topic === topic);
  const visible = select(active);

  return (
    <div className="wrap">
      <div className={styles.filters} role="group" aria-label="Темы статей">
        {(Object.keys(topics) as TTopic[]).map((topic) => (
          <button
            key={topic}
            type="button"
            aria-pressed={active === topic}
            onClick={() => setActive(topic)}
          >
            {topics[topic]}
            <span className="mono">{select(topic).length}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">Показано статей: {visible.length}</p>
      <div className={styles.grid}>{visible.map(({ card }) => card)}</div>
    </div>
  );
};
