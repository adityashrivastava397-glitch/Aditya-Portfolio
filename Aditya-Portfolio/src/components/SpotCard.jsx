import { motion } from "framer-motion";

// Card whose glow follows the cursor (styles live in index.css → .spot)
const SpotCard = ({ className = "", children, ...rest }) => {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div onMouseMove={handleMove} className={`spot ${className}`} {...rest}>
      {children}
    </motion.div>
  );
};

export default SpotCard;
