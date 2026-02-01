import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SocialFeed = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [animateGrid, setAnimateGrid] = useState(false);

  const slides = [
    [
      "./social-feed/first.jpg",
      "./social-feed/second.jpg",
      "./social-feed/third.jpg",
      "./social-feed/first.jpg",
      "./social-feed/second.jpg",
      "./social-feed/third.jpg",
      "./social-feed/first.jpg",
      "./social-feed/second.jpg",
      "./social-feed/third.jpg",
    ],
    [
      "./social-feed/first.jpg",
      "./social-feed/second.jpg",
      "./social-feed/third.jpg",
      "./social-feed/first.jpg",
      "./social-feed/second.jpg",
      "./social-feed/third.jpg",
    ],
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setAnimateGrid(true);

    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsRefreshing(false);
    }, 300);

    setTimeout(() => {
      setAnimateGrid(false);
    }, 600);
  };

  return (
    <section
      id="social-feed"
      className="my-6 space-y-6 flex justify-center flex-col items-center w-full px-20"
    >
      <div className=" w-full border-t-2 border-b-2 flex flex-row justify-center py-2 items-center">
        <h2 className=" text-8xl">Social Feed</h2>
        <motion.button
          className=" absolute right-42 mt-6"
          onClick={handleRefresh}
          animate={{
            rotate: isRefreshing ? 360 : 0,
          }}
          transition={{
            duration: 0.3,
            ease: "easeInOut",
          }}
        >
          <img src="./social-feed/refresh-sf.svg" alt="" />
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className={`grid grid-cols-3 gap-4 ${animateGrid ? "animate-pulse" : ""}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: 1,
            scale: 1,
            transition: {
              duration: 0.4,
              ease: "easeOut",
              staggerChildren: 0.05,
            },
          }}
          exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
        >
          {slides[currentSlide].map((el, key) => {
            return (
              <motion.div
                key={`${currentSlide}-${key}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: key * 0.05,
                    duration: 0.3,
                  },
                }}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="overflow-hidden rounded-sm"
              >
                <img src={el} alt="" className="w-100 h-100 object-cover" />
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default SocialFeed;
