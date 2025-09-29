// src/LanguageDropdown.tsx
import React from 'react';
import { useTranslationContext } from './TranslationContext';

const LanguageDropdown: React.FC = () => {
  const { setLanguage } = useTranslationContext();

  const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(event.target.value);
  };

  return (
    <select onChange={handleLanguageChange} className="w-[10rem] h-[3rem] px-2 rounded-xl border">
      <option value="en">English</option>
      <option value="hi">Hindi</option>
      <option value="kn">Kannada</option>
      <option value="ta">Tamil</option>
      <option value="te">Telugu</option>
      <option value="ml">Malayalam</option>
    </select>
  );
};

export default LanguageDropdown;
