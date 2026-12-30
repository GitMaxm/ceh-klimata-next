import Link from 'next/link';

import { typograph } from '@/shared/lib';

import type { TPost } from '../model/types';
import styles from './PostCard.module.css';
import { PostMeta } from './PostMeta';

type TPostCardProps = {
  post: TPost;
  headingLevel?: 'h2' | 'h3';
  priority?: boolean;
  tone?: 'on-dark' | 'on-light';
};

export const PostCard = ({
  post,
  headingLevel: Heading = 'h3',
  priority = false,
  tone = 'on-light',
}: TPostCardProps) => (
  <Link href={`/blog/${post.slug}/`} className={styles.card} data-tone={tone}>
    <div className={styles.media}>
      <img
        src={post.cover}
        alt=""
        width={800}
        height={600}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </div>
    <p className={`${styles.meta} mono`}>
      <PostMeta post={post} />
    </p>
    <Heading className={styles.title}>{typograph(post.title)}</Heading>
    <p className={styles.text}>{typograph(post.description)}</p>
  </Link>
);
