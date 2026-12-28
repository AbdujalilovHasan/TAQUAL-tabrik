import { useState } from "react";
import { Sun, Moon, Languages, Printer } from "lucide-react";
import logo from "../../assets/images/logotitle.png";
import logolight from "../../assets/images/taqu.png";
import "./Title.css";

const languages = [
  { code: "uz", name: "O‘zbekcha", flag: "🇺🇿" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "en", name: "English", flag: "🇬🇧" },
];

const titles = {
  uz: {
    university: "Toshkent arxitektura-qurilish universiteti",
    lyceum: "qoshidagi akademik litsey",
    heading: "DIREKTOR BAYRAM TABRIGI",
    theme: "Rang rejimi",
    language: "Tilni almashtirish",
    print: "Chop etish",
  },
  ru: {
    university: "Ташкентский архитектурно-строительный университет",
    lyceum: "академический лицей при университете",
    heading: "ПОЗДРАВЛЕНИЕ ДИРЕКТОРА",
    theme: "Сменить тему",
    language: "Выбрать язык",
    print: "Печать",
  },
  en: {
    university: "Tashkent University of Architecture and Civil Engineering",
    lyceum: "Academic Lyceum at the University",
    heading: "DIRECTOR'S NEW YEAR GREETING",
    theme: "Change theme",
    language: "Change language",
    print: "Print",
  },
};

const Title = ({ theme, setTheme, language, setLanguage }) => {
  const [languageOpen, setLanguageOpen] = useState(false);

  const current = titles[language];

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="title-header">
      <div className="title-actions">
        <button
          className="title-action-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          title={current.theme}
          aria-label={current.theme}
        >
          {theme === "dark" ? <Sun size={27} /> : <Moon size={27} />}
        </button>

        <div className="language-wrapper">
          <button
            className="title-action-btn"
            onClick={() => setLanguageOpen(!languageOpen)}
            title={current.language}
            aria-label={current.language}
          >
            <Languages size={27} />
          </button>

          {languageOpen && (
            <div className="language-dropdown">
              {languages.map((item) => (
                <button
                  key={item.code}
                  onClick={() => {
                    setLanguage(item.code);
                    setLanguageOpen(false);
                  }}
                  className={`language-option ${
                    language === item.code ? "active" : ""
                  }`}
                >
                  <span>{item.flag}</span>
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          className="title-action-btn"
          onClick={handlePrint}
          title={current.print}
          aria-label={current.print}
        >
          <Printer size={27} />
        </button>
      </div>

      <div className="title-logo">
        <img
          src={theme === "dark" ? logo : logolight}
          alt="Akademik litsey logotipi"
        />
      </div>

      <div className="title-content">
        <p className="university-name">{current.university}</p>
        <p className="lyceum-name">{current.lyceum}</p>
        <h1 className="main-title">{current.heading}</h1>
      </div>
    </header>
  );
};

export default Title;