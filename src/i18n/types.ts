export type KasszyFeature =
  | "login"
  | "passkey"
  | "mcp"
  | "offline"
  | "realtime"
  | "recurring"
  | "push"
  | "backup"
  | "encryption"
  | "sharing"
  | "securityAlerts"
  | "export"
  | "import"
  | "stats";

export type Translation = {
  metaTitle: string;
  tagMetaTitle: string;
  tagMetaDescription: string;
  metaDescription: string;
  shareImageAlt: string;
  nav: {
    blog: string;
    about: string;
    projects: string;
    sqlQuiz: string;
  };
  digitalGarden: {
    definition: string;
    introduction: string;
  };
  about: {
    degree: string;
    programmingRoots: string;
    programmingWhy: string;
    experience: string;
    choiceOfWeapon: string;
    hobbies: string;
  };
  projects: {
    descriptionOld: string;
    plastic3matchDescription: string;
    kasszy: {
      eyebrow: string;
      tagline: string;
      cta: string;
      learnMore: string;
      newTab: string;
      imageAlt: string;
      carouselLabel: string;
      prev: string;
      next: string;
      slideLabel: string;
      features: Record<KasszyFeature, { title: string; description: string }>;
    };
  };
  author: {
    name: string;
    alternateName: string;
    jobTitle: string;
  };
  post: {
    updated: string;
    firstPublished: string;
  };
  notFound: {
    heading: string;
    message: string;
    homeLink: string;
  };
  footer: {
    copyright: string;
  };
  dyslexicToggle: {
    dyslexicMode: string;
    dyslexicModeDisclaimer: string;
    settings: string;
  };
  sqlQuiz: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    intro: string;
    levelSelect: {
      heading: string;
      beginnerLabel: string;
      beginnerDescription: string;
      intermediateLabel: string;
      intermediateDescription: string;
      expertLabel: string;
      expertDescription: string;
      startButton: string;
    };
    quiz: {
      progressTemplate: string;
      correctFeedback: string;
      incorrectFeedback: string;
      explanationLabel: string;
      nextButton: string;
    };
    results: {
      heading: string;
      scoreTemplate: string;
      playAgainButton: string;
      changeLevelButton: string;
    };
  };
};