import Link from 'next/link';

import { SERVICES } from '@/entities/service';
import { typograph } from '@/shared/lib';
import { SectionHeader } from '@/shared/ui';

import styles from './ServicesOverview.module.css';

export const ServicesOverview = () => (
  <section className={`section ${styles.section}`} data-ground="dark">
    <div className="wrap">
      <SectionHeader
        title="Вентиляция, кондиционирование и&nbsp;сервис"
        href="/services/"
        linkText="Смотреть все услуги"
        tone="on-dark"
      />
      <ul className={styles.grid}>
        {SERVICES.map((service) => (
          <li key={service.slug}>
            <Link href={`/services/${service.slug}/`} className={styles.cell}>
              <span className={styles.pipe} data-route={service.route} aria-hidden="true" />
              <h3 className={styles.title}>{typograph(service.title)}</h3>
              <p className={styles.text}>{typograph(service.short)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
