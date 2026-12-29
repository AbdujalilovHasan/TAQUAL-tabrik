import { useEffect, useState } from "react";

import Title from "./components/title/Title";
import Tabrik from "./components/main/Tabrik";
import Footer from "./components/footer/Footer";
import Snowfall from "./components/snowfall/Snowfall";

import "./index.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "uz";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  return (
    <div className={`app ${theme}`}>
      <Snowfall theme={theme} />

      <Title
        theme={theme}
        setTheme={setTheme}
        language={language}
        setLanguage={setLanguage}
      />

      <Tabrik language={language} />

      <Footer language={language} />
    </div>
  );
}

export default App;