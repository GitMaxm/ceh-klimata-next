import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getProject } from '@/entities/project';
import { SERVICE_DETAILS, SERVICES } from '@/entities/service';
import { pageMeta, photoSrc, PROJECTS_IMG_ROOT, typograph } from '@/shared/lib';
import { ArrowLink, Breadcrumbs, ContactActions } from '@/shared/ui';
import { ContactClose } from '@/widgets/contact-close';
import { Faq } from '@/widgets/faq';

import styles from '../../../styles/pages/service.module.css';
import { ServicePhoto } from '../ServicePhoto';

type TProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

const getService = (slug: string) => {
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return {
    ...service,
    ...SERVICE_DETAILS[service.slug],
    path: `/services/${service.slug}/`,
  };
};

export const generateMetadata = async ({ params }: TProps): Promise<Metadata> => {
  const service = getService((await params).slug);

  return pageMeta({
    title: service.meta,
    description: service.lead,
    path: service.path,
  });
};

export default async function ServicePage({ params }: TProps) {
  const service = getService((await params).slug);
  const project = getProject(service.projectSlug);

  return (
    <>
      <section className={styles.hero} data-ground="dark">
        <div className={`wrap ${styles.split}`}>
          <div className={styles.intro}>
            <Breadcrumbs
              items={[
                { href: '/services/', label: 'Услуги' },
                { href: service.path, label: service.slug === 'ventilation' ? 'Вентиляция' : service.title },
              ]}
            />
            <div data-enter>
              <h1 className={styles.title} data-service={service.slug}>
                {typograph(service.title)}
              </h1>
              <p className={`lede ${styles.lede}`}>{typograph(service.lead)}</p>
              <ContactActions />
            </div>
          </div>
          <img
            className={styles.heroPhoto}
            src={photoSrc(service.projectSlug, service.hero)}
            alt={service.alt}
            fetchPriority="high"
          />
        </div>
      </section>

      <section className={`wrap ${styles.work}`}>
        <h2 className="h2">Что входит в работу</h2>
        <div className={styles.steps}>
          {service.stages.map((stage) => (
            <div key={stage.slug} className={styles.step}>
              <h3>{stage.title}</h3>
              <p>{typograph(stage.text)}</p>
              <ArrowLink variant="inline" href={`/blog/${stage.slug}/`} className={styles.link}>
                {typograph(stage.link)}
              </ArrowLink>
            </div>
          ))}
        </div>
      </section>

      {project && (
        <section className={`wrap ${styles.project}`}>
          <div className={styles.split}>
            <h2 className="h2">{project.title}</h2>
            <p className={styles.description}>{typograph(service.project)}</p>
          </div>
          <div className={styles.photos}>
            {service.images.map(({ photo, caption, alt }) => (
              <figure key={photo}>
                <figcaption>{caption}</figcaption>
                <ServicePhoto
                  src={
                    photo === 'plan'
                      ? `${PROJECTS_IMG_ROOT}/${project.folder}/${project.plan}`
                      : photoSrc(project.folder, photo)
                  }
                  plan={photo === 'plan'}
                  alt={alt}
                />
              </figure>
            ))}
          </div>
          <ArrowLink variant="inline" className={styles.link} href={`/projects/${project.slug}/`}>
            Смотреть проект
          </ArrowLink>
        </section>
      )}

      <Faq questions={service.questions} />
      <ContactClose />
    </>
  );
}
