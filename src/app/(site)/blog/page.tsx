import type { Metadata } from 'next';

import { getPosts, PostCard } from '@/entities/post';
import { pageMeta } from '@/shared/lib';
import { PageIntro } from '@/shared/ui';
import { ContactClose } from '@/widgets/contact-close';

import styles from '../../styles/pages/blog.module.css';
import { BlogFilter } from './BlogFilter';

export const metadata: Metadata = pageMeta({
  title: 'Блог о вентиляции и кондиционировании',
  description:
    'Статьи «Цеха Климата» о вентиляции, кондиционировании и увлажнении воздуха. Как выбрать оборудование, согласовать проект, принять монтаж и обслуживать систему.',
  path: '/blog/',
});

export default function BlogPage() {
  const posts = getPosts();

  return (
    <>
      <PageIntro
        crumbs={[{ href: '/blog/', label: 'Блог' }]}
        title="Блог о вентиляции и кондиционировании"
        lede="Разбираем, как выбрать оборудование, спланировать монтаж и ухаживать за системой после ремонта."
      />
      <section className={`section ${styles.section}`}>
        <BlogFilter
          cards={posts.map((post, index) => ({
            topic: post.topic,
            card: <PostCard key={post.slug} post={post} headingLevel="h2" priority={index === 0} />,
          }))}
        />
      </section>
      <ContactClose />
    </>
  );
}
