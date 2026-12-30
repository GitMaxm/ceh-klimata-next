import { formatDate } from '@/shared/lib';

import type { TPost } from '../model/types';

type TPostMetaProps = {
  post: Pick<TPost, 'date' | 'issue' | 'readingMinutes'>;
  inline?: boolean;
};

export const PostMeta = ({ post, inline = false }: TPostMetaProps) => (
  <>
    <time dateTime={post.date}>
      {post.issue && 'Выпуск от '}
      {formatDate(post.date)}
    </time>
    {inline && ' · '}
    <span>{post.readingMinutes} мин чтения</span>
  </>
);
