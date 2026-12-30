import { PostCard, type TPost } from '@/entities/post';
import { SectionHeader } from '@/shared/ui';

import styles from './BlogPreview.module.css';

type TBlogPreviewProps = {
  posts: TPost[];
  title?: string;
};

export const BlogPreview = ({ posts, title = 'Статьи о вентиляции и кондиционировании' }: TBlogPreviewProps) => (
  <section className={`section ${styles.section}`}>
    <div className="wrap">
      <SectionHeader title={title} href="/blog/" linkText="Читать все статьи" />
      <div className={styles.grid}>
        {posts.slice(0, 3).map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  </section>
);
