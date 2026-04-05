import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchStrapi, StrapiResponse, StrapiData } from '@/shared/utils/strapi';

export interface Job {
  period: string;
  role: string;
  description: string;
}

export const useExperienceViewModel = () => {
  const { i18n, t } = useTranslation();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [tag, setTag] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperience = async () => {
      setLoading(true);
      try {
        const locale = i18n.language || 'es';
        
        // In Strapi 5, collection types are fetched via their plural name
        const res = await fetchStrapi<StrapiResponse<StrapiData<Job>[]>>('jobs', { locale });
        
        if (res?.data && res.data.length > 0) {
          const mappedJobs = res.data.map(item => ({
            period: item.attributes.period,
            role: item.attributes.role,
            description: item.attributes.description
          }));
          setJobs(mappedJobs);
        } else {
          // Fallback to i18n if no data in CMS
          setJobs(t('experience.jobs', { returnObjects: true }) as Job[]);
        }
        
        setTag(t('experience.tag'));
      } catch (err) {
        console.error('Experience VM Error:', err);
        setJobs(t('experience.jobs', { returnObjects: true }) as Job[]);
        setTag(t('experience.tag'));
      } finally {
        setLoading(false);
      }
    };

    fetchExperience();
  }, [i18n.language, t]);

  return { jobs, tag, loading };
};
