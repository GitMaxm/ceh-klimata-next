import type { ReactNode } from 'react';

import { ArrowLink } from '../arrow-link';
import styles from './SectionHeader.module.css';

type TSectionHeaderProps = {
  href: string;
  linkText: string;
  title: ReactNode;
  tone?: 'on-light' | 'on-dark';
};

export const SectionHeader = ({ href, linkText, title, tone = 'on-light' }: TSectionHeaderProps) => (
  <div className={styles.head}>
    <h2 className="h2">{title}</h2>
    <ArrowLink href={href} className={styles.link} variant={tone === 'on-dark' ? 'light' : 'default'}>
      {linkText}
    </ArrowLink>
  </div>
);
