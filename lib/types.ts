export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface HeroContent {
  subtitle: string;
  lines: { text: string; marginLeft: string }[];
  description: string;
}

export interface Project {
  number: string;
  title: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  aspect: "video" | "portrait" | "square" | "tall";
}

export interface ProjectRow {
  projects: Project[];
  layout: "large-small" | "three-equal" | "small-large";
}

export interface Service {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Award {
  label: string;
  title: string;
}

export interface ContactInfo {
  label: string;
  value: string;
  href?: string;
  type?: "email" | "phone" | "address";
}

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea";
  required?: boolean;
  half?: boolean;
}

export interface PressPublication {
  name: string;
}

export interface FooterColumn {
  text: string;
  highlight?: string;
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  brief: string;
  referral: string;
}

export interface ModalFormValues {
  name: string;
  phone: string;
  email: string;
  message: string;
}
