import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchStrapi } from '@/shared/utils/strapi';

export interface HeroData {
  title1: string;
  title2: string;
  description: string;
  workWithMe: string;
  viewProjects: string;
  profileImage?: {
    url: string;
    alternativeText?: string;
  };
}

export const useHeroViewModel = () => {
  const { i18n, t } = useTranslation();
  const [hero, setHero] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHero = async () => {
      setLoading(true);
      try {
        const locale = i18n.language || 'es';
        const res = await fetchStrapi<any>('hero', { locale, populate: '*' });
        if (res?.data) {
          setHero({
            title1: res.data.title1,
            title2: res.data.title2,
            description: res.data.description,
            workWithMe: res.data.workWithMe,
            viewProjects: res.data.viewProjects,
            // Assuming profileImage structure from Strapi response
            profileImage: res.data.profileImage?.url ? {
              url: res.data.profileImage.url,
              alternativeText: res.data.profileImage.name
            } : undefined
          });
        }
      } catch (err) {
        console.error('Hero VM Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHero();
  }, [i18n.language]);

  // Fallback to static translations if CMS data is missing (useful for initial setup or empty CMS)
  const data: HeroData = {
    title1: hero?.title1 || t('hero.title1'),
    title2: hero?.title2 || t('hero.title2'),
    description: hero?.description || t('hero.description'),
    workWithMe: hero?.workWithMe || t('hero.workWithMe'),
    viewProjects: hero?.viewProjects || t('hero.viewProjects'),
    profileImage: hero?.profileImage || { url: '/personal-foto.png', alternativeText: 'Hernán David Velásquez Meriño' }
  };

  return { data, loading };
};
