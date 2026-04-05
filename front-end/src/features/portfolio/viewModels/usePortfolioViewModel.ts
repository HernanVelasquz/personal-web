import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchStrapi, StrapiResponse, StrapiData } from '@/shared/utils/strapi';

export interface Project {
  title: string;
  description: string;
  tags: string[];
  thumbnail?: {
    url: string;
  };
}

export const usePortfolioViewModel = () => {
  const { i18n, t } = useTranslation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      setLoading(true);
      try {
        const locale = i18n.language || 'es';
        const res = await fetchStrapi<StrapiResponse<StrapiData<Project>[]>>('projects', { locale, populate: '*' });
        
        if (res?.data && res.data.length > 0) {
          const mappedProjects = res.data.map(item => ({
            title: item.attributes.title,
            description: item.attributes.description,
            // Ensure tags is handled if it's a JSON array or a string in CMS
            tags: Array.isArray(item.attributes.tags) ? item.attributes.tags : [],
            thumbnail: item.attributes.thumbnail
          }));
          setProjects(mappedProjects);
        } else {
          setProjects(t('portfolio.projects', { returnObjects: true }) as Project[]);
        }
      } catch (err) {
        console.error('Portfolio VM Error:', err);
        setProjects(t('portfolio.projects', { returnObjects: true }) as Project[]);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [i18n.language, t]);

  const bgTitle = t('portfolio.bgTitle');
  const title = t('portfolio.title');

  return { projects, bgTitle, title, loading };
};
