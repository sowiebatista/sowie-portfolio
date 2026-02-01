import { motion } from "framer-motion";
import { easeInOut, easeIn } from "framer-motion";

interface AnimatedSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  delay?: number;
  triggerOnce?: boolean;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  id,
  className = "",
  delay = 0,
  triggerOnce = true,
}) => {
  const containerVariants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
      y: 20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: easeInOut,
        staggerChildren: 0.5,
        delayChildren: delay,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: {
        duration: 0.3,
        ease: easeIn,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.2,
        ease: easeInOut,
      },
    },
    exit: {
      y: 20,
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.2,
        ease: easeIn,
      },
    },
  };

  return (
    <motion.section
      id={id}
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{
        once: triggerOnce,
        margin: "-150px 0px -150px 0px",
      }}
    >
      <motion.div variants={itemVariants} className="w-full flex items-center">
        {children}
      </motion.div>
    </motion.section>
  );
};

export default AnimatedSection;
