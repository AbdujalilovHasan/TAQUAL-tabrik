import { FaRegSnowflake } from "react-icons/fa";
import "./Snowfall.css";

const snowflakes = Array.from({ length: 45 }, (_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  size: `${Math.random() * 10 + 10}px`,
  duration: `${Math.random() * 10 + 8}s`,
  delay: `${Math.random() * -20}s`,
  opacity: Math.random() * 0.25 + 0.15,
}));

const Snowfall = ({ theme }) => {
  return (
    <div className={`snowfall ${theme}`}>
      {snowflakes.map((snow) => (
        <FaRegSnowflake
          key={snow.id}
          className="snowflake"
          style={{
            left: snow.left,
            fontSize: snow.size,
            animationDuration: snow.duration,
            animationDelay: snow.delay,
            opacity: snow.opacity,
          }}
        />
      ))}
    </div>
  );
};

export default Snowfall;