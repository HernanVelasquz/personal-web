import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchStrapi } from '@/shared/utils/strapi';

export interface FooterData {
  copyright: string;
}

export const useFooterViewModel = () => {
  const { i18n, t } = useTranslation();
  const [footer, setFooter] = useState<FooterData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFooter = async () => {
      setLoading(true);
      try {
        const locale = i18n.language || 'es';
        const res = await fetchStrapi<any>('footer', { locale });
        if (res?.data) {
          setFooter(res.data);
        }
      } catch (err) {
        console.error('Footer VM Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFooter();
  }, [i18n.language]);

  const currentYear = new Date().getFullYear();
  const data: FooterData = {
    copyright: footer?.copyright || t('footer.copyright', { year: currentYear }),
  };

  return { data, loading };
};
