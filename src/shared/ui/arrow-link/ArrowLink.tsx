import Link from 'next/link';
import type { ReactNode } from 'react';

import { IconArrowRight } from '../icons';
import styles from './ArrowLink.module.css';

type TArrowLinkProps = {
  href: string;
  children: ReactNode;
  variant?: 'default' | 'light' | 'inline';
  className?: string;
  'aria-label'?: string;
};

export const ArrowLink = ({ href, children, variant = 'default', className, ...props }: TArrowLinkProps) => (
  <Link href={href} className={[styles.link, className].filter(Boolean).join(' ')} data-variant={variant} {...props}>
    {children}
    <IconArrowRight />
  </Link>
);
