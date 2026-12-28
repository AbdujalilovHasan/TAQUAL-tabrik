
import "./Tabrik.css";
import { translations } from "../../translations";

const Tabrik = ({ language }) => {
  const content = translations[language];

  return (
    <main className="tabrik-main">
      <article className="tabrik-card">
        <section className="tabrik-section">
          <h3>{content.introTitle}</h3>
          <p>{content.intro}</p>
        </section>

        {content.sections.map((section, index) => (
          <section className="tabrik-section" key={index}>
            <h3>{section.title}</h3>

            {section.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </section>
        ))}

        <h3 className="tabrik-final">{content.final}</h3>

        <div className="director-signature">
          <p>{content.director}</p>
          <strong>Saidov Ğulom Odinayeviç</strong>
        </div>
      </article>
    </main>
  );
};

export default Tabrik;