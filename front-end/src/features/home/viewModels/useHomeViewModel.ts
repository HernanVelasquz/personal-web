import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchStrapi } from '@/shared/utils/strapi';

/**
 * Interface definition for Hero data from Strapi
 */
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

/**
 * Interface definition for Biography data from Strapi
 */
export interface BiographyData {
  tag: string;
  title: string;
  p1: string;
  p2: string;
  languagesLabel: string;
  languagesText: string;
  statusLabel: string;
  statusText: string;
}

/**
 * ViewModel for the Home feature
 * Handles data fetching from Strapi and state management
 */
export const useHomeViewModel = () => {
  const { i18n, t } = useTranslation();
  const [hero, setHero] = useState<HeroData | null>(null);
  const [biography, setBiography] = useState<BiographyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHomeData = async () => {
    setLoading(true);
    try {
      const locale = i18n.language || 'es';
      
      // Fetching Hero and Biography in parallel
      const [heroRes, biographyRes] = await Promise.all([
        fetchStrapi<any>('hero', { locale, populate: '*' }),
        fetchStrapi<any>('biography', { locale })
      ]);

      // Map the data accordingly, ensuring it matches the HeroData and BiographyData interfaces
      if (heroRes?.data) {
        setHero({
          title1: heroRes.data.title1 || t('hero.title1'),
          title2: heroRes.data.title2 || t('hero.title2'),
          description: heroRes.data.description || t('hero.description'),
          workWithMe: heroRes.data.workWithMe || t('hero.workWithMe'),
          viewProjects: heroRes.data.viewProjects || t('hero.viewProjects'),
          profileImage: heroRes.data.profileImage ? {
            url: heroRes.data.profileImage.url,
            alternativeText: heroRes.data.profileImage.alternativeText
          } : undefined
        });
      }

      if (biographyRes?.data) {
        setBiography({
          tag: biographyRes.data.tag || t('biography.tag'),
          title: biographyRes.data.title || t('biography.title'),
          p1: biographyRes.data.p1 || t('biography.p1'),
          p2: biographyRes.data.p2 || t('biography.p2'),
          languagesLabel: biographyRes.data.languagesLabel || t('biography.languagesLabel'),
          languagesText: biographyRes.data.languagesText || t('biography.languagesText'),
          statusLabel: biographyRes.data.statusLabel || t('biography.statusLabel'),
          statusText: biographyRes.data.statusText || t('biography.statusText')
        });
      }
      
      setError(null);
    } catch (err) {
      console.error('Home ViewModel Error:', err);
      // Even on error, we might want to keep the null values so components can handle fallbacks or show translation data
      setError('Failed to load content from CMS');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHomeData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i18n.language]);

  return {
    hero,
    biography,
    loading,
    error,
    refresh: fetchHomeData
  };
};
