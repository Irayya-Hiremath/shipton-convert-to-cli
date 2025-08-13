import { useTranslation as useI18nTranslation } from 'react-i18next';

export const useTranslation = () => {
  const { t, i18n } = useI18nTranslation();

  const changeLanguage = async (languageCode) => {
    await i18n.changeLanguage(languageCode);
  };

  const getCurrentLanguage = () => i18n.language;

  const getAvailableLanguages = () => Object.keys(i18n.options.resources);

  return {
    t,
    changeLanguage,
    getCurrentLanguage,
    getAvailableLanguages,
    currentLanguage: i18n.language,
  };
}; 