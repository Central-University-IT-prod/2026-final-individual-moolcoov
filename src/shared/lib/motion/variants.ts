export const fadeInVariants = {
  hidden: { opacity: 0, transition: { duration: 0.2 } },
  visible: { opacity: 1, transition: { duration: 0.4 } },
};

export const fadeIn = {
  initial: fadeInVariants.hidden,
  animate: fadeInVariants.visible,
};

export const fadeOut = {
  animate: fadeInVariants.visible,
  exit: fadeInVariants.hidden,
};

export const fadeInOut = {
  initial: fadeInVariants.hidden,
  animate: fadeInVariants.visible,
  exit: fadeInVariants.hidden,
};
