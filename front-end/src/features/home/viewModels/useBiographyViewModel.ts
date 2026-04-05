import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchStrapi } from '@/shared/utils/strapi';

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

export const useBiographyViewModel = () => {
  const { i18n, t } = useTranslation();
  const [biography, setBiography] = useState<BiographyData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBiography = async () => {
      setLoading(true);
      try {
        const locale = i18n.language || 'es';
        const res = await fetchStrapi<any>('biography', { locale });
        if (res?.data) {
          setBiography(res.data);
        }
      } catch (err) {
        console.error('Biography VM Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBiography();
  }, [i18n.language]);

  const data: BiographyData = {
    tag: biography?.tag || t('biography.tag'),
    title: biography?.title || t('biography.title'),
    p1: biography?.p1 || t('biography.p1'),
    p2: biography?.p2 || t('biography.p2'),
    languagesLabel: biography?.languagesLabel || t('biography.languagesLabel'),
    languagesText: biography?.languagesText || t('biography.languagesText'),
    statusLabel: biography?.statusLabel || t('biography.statusLabel'),
    statusText: biography?.statusText || t('biography.statusText'),
  };

  return { data, loading };
};
