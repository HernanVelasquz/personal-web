import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchStrapi, StrapiResponse, StrapiData } from '@/shared/utils/strapi';

export interface FaqItem {
  question: string;
  answer: string;
}

export const useFaqViewModel = () => {
  const { i18n, t } = useTranslation();
  const [items, setItems] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaq = async () => {
      setLoading(true);
      try {
        const locale = i18n.language || 'es';
        const res = await fetchStrapi<StrapiResponse<StrapiData<FaqItem>[]>>('faq-items', { locale });
        
        if (res?.data && res.data.length > 0) {
          const mappedItems = res.data.map(item => ({
            question: item.attributes.question,
            answer: item.attributes.answer
          }));
          setItems(mappedItems);
        } else {
          setItems(t('faq.items', { returnObjects: true }) as FaqItem[]);
        }
      } catch (err) {
        console.error('FAQ VM Error:', err);
        setItems(t('faq.items', { returnObjects: true }) as FaqItem[]);
      } finally {
        setLoading(false);
      }
    };

    fetchFaq();
  }, [i18n.language, t]);

  const title = t('faq.title');
  const subtitle = t('faq.subtitle');

  return { items, title, subtitle, loading };
};
