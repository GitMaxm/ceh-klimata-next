import { Reveal } from '@/shared/ui';

import styles from './WorkProcess.module.css';

const STEPS = [
  { title: 'Подбор оборудования', text: 'Сравниваем варианты по цене и по тому, сколько места они займут.' },
  { title: 'Проектирование', text: 'Рассчитываем подачу воздуха и охлаждение. На плане показываем, где пройдут трубы и каналы.' },
  { title: 'Монтаж', text: 'До отделки крепим скрытые блоки, прокладываем воздуховоды и трубки, проверяем слив.' },
  { title: 'Пусконаладка', text: 'Запускаем систему, измеряем подачу воздуха в комнатах и показываем, как пользоваться пультом.' },
  { title: 'Обслуживание', text: 'Осматриваем оборудование, чистим или меняем фильтры и проверяем настройки.' },
];

type TWorkProcessProps = {
  tone?: 'concrete' | 'plaster';
};

export const WorkProcess = ({ tone = 'concrete' }: TWorkProcessProps) => (
  <section className={`section ${styles.section}`} data-tone={tone}>
    <div className="wrap">
      <h2 className="h2">Этапы работы</h2>
      <p className="lede">
        Если вы поручаете нам весь проект, от первых чертежей до обслуживания с вами работает одна команда.
      </p>
      <Reveal className={styles.track}>
        <span className={styles.line} aria-hidden="true" />
        <ol className={styles.steps}>
          {STEPS.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={`${styles.num} mono`}>{String(index + 1).padStart(2, '0')}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  </section>
);
