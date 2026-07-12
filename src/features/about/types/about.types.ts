export type AboutImage = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type AboutHeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  image: AboutImage | null;
};

export type AboutStoryContent = {
  title: string;
  paragraphs: string[];
  image: AboutImage | null;
};

export type AboutMissionContent = {
  title: string;
  description: string;
};

export type AboutVisionContent = {
  title: string;
  description: string;
};

export type AboutValueItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type AboutCoreValuesContent = {
  title: string;
  description: string;
  items: AboutValueItem[];
};

export type AboutWhyChooseUsItem = {
  id: string;
  title: string;
  description: string;
};

export type AboutWhyChooseUsContent = {
  title: string;
  description: string;
  items: AboutWhyChooseUsItem[];
};

export type AboutStatisticItem = {
  id: string;
  label: string;
  value: string;
  description: string;
};

export type AboutStatisticsContent = {
  title: string;
  description: string;
  items: AboutStatisticItem[];
};

export type AboutTeamMemberSocialLink = {
  platform: string;
  label: string;
  href: string;
};

export type AboutTeamMember = {
  id: string;
  name: string;
  role: string;
  photo: AboutImage;
  socialLinks: AboutTeamMemberSocialLink[];
};

export type AboutTeamContent = {
  title: string;
  description: string;
  members: AboutTeamMember[];
};

export type AboutTimelineItem = {
  id: string;
  year: string;
  title: string;
  description: string;
};

export type AboutTimelineContent = {
  title: string;
  description: string;
  items: AboutTimelineItem[];
};

export type AboutFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type AboutFaqContent = {
  title: string;
  description: string;
  items: AboutFaqItem[];
};

export type AboutContactCtaContent = {
  title: string;
  description: string;
  primaryActionLabel: string;
  primaryActionHref: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
};

export type AboutContent = {
  hero: AboutHeroContent;
  story: AboutStoryContent;
  mission: AboutMissionContent;
  vision: AboutVisionContent;
  coreValues: AboutCoreValuesContent;
  whyChooseUs: AboutWhyChooseUsContent;
  statistics: AboutStatisticsContent;
  team: AboutTeamContent;
  timeline: AboutTimelineContent;
  faq: AboutFaqContent;
  contactCta: AboutContactCtaContent;
};
