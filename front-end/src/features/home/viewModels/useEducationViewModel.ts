import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchStrapi } from '@/shared/utils/strapi';

export interface EducationData {
  tag: string;
  degree: string;
  university: string;
  expected: string;
}

export const useEducationViewModel = () => {
  const { i18n, t } = useTranslation();
  const [edu, setEdu] = useState<EducationData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEducation = async () => {
      setLoading(true);
      try {
        const locale = i18n.language || 'es';
        const res = await fetchStrapi<any>('education', { locale });
        if (res?.data) {
          setEdu(res.data);
        }
      } catch (err) {
        console.error('Education VM Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEducation();
  }, [i18n.language]);

  const data: EducationData = {
    tag: edu?.tag || t('education.tag'),
    degree: edu?.degree || t('education.degree'),
    university: edu?.university || t('education.university'),
    expected: edu?.expected || t('education.expected'),
  };

  return { data, loading };
};
