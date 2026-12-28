import { FaTelegramPlane, FaInstagram, FaFacebookF } from "react-icons/fa";

import logo from "../../assets/images/logofooter.png";
import "./Footer.css";

const footerTexts = {
  uz: "Ijtimoiy tarmoqlar",
  ru: "Социальные сети",
  en: "Social media",
};

const Footer = ({ language }) => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img
            src={logo}
            alt="Akademik litsey logotipi"
            className="footer-logo"
          />
        </div>

        <div className="footer-social">
          <h3>{footerTexts[language]}</h3>

          <div className="social-links">
            <a
              href="https://t.me/taqu_al"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="social-icon telegram"
            >
              <FaTelegramPlane />
            </a>

            <a
              href="#"
              aria-label="Instagram"
              className="social-icon instagram"
            >
              <FaInstagram />
            </a>

            <a href="#" aria-label="Facebook" className="social-icon facebook">
              <FaFacebookF />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;