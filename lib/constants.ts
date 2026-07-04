import type {
  NavLink,
  HeroContent,
  ProjectRow,
  Service,
  ProcessStep,
  Award,
  ContactInfo,
  PressPublication,
  FooterColumn,
  FormField,
} from "./types";

export const SITE_TITLE = "Forme Studio | London Architecture & Interior Design";
export const SITE_DESCRIPTION =
  "Forme Studio is a design-led architecture and interior design practice based in London, focused on the intersection of modern utility and timeless craftsmanship.";

export const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "#work", active: true },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export const HERO: HeroContent = {
  subtitle: "Architecture & Interior Design \u2014 London",
  lines: [
    { text: "Space", marginLeft: "15%" },
    { text: "made", marginLeft: "25%" },
    { text: "deliberate.", marginLeft: "40%" },
  ],
  description:
    "We design buildings and interiors that are specific to their place, creating atmospheres of quiet intensity and functional elegance through a rigorous material palette and structural honesty.",
};

export const PROJECT_ROWS: ProjectRow[] = [
  {
    layout: "large-small",
    projects: [
      {
        number: "01",
        title: "Kensington Residence",
        category: "Private Residential \u00B7 2024",
        imageUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuD-jaSjybAwDA589aWXneQTE-A2DaV_nEzpzWjv1MADuLgI4wUrYWZh5okNCHmsDWDRiZtq5FMTyiIdBdhBzyWLPMOYu2m9AwIL82mo5-AYQlA2JDRGvjyZIGG_Iu5IQLUFwub3CwZZXfA-WQ-o9o_8kRiCBWzwLA36Da1ybfYz5fszFaZCYeyDTZGEyn7mYdKlfHYBz0HsVSVMYRJ_3HLjI2awH2yhpxnqGOnkjsKwIO_sj26PQl7fxTJQr4XuPAHcCpK9Qe7lJc8",
        imageAlt:
          "minimalist concrete villa in the evening with warm interior lighting and linear architectural lines",
        aspect: "video",
      },
      {
        number: "02",
        title: "The Oak House",
        category: "Restoration \u00B7 2023",
        imageUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuA81KLPFnTb0EzQcHEyTyhWeMyTiU5JWlo2H1SMJPaK5CSmk2hWgQTrREmBi6tBZkMlZFy37hDKW8RBkKPhjU5QpyykQ9S3mJr4KZ3rE8DZXsOhM8exTk48cX1UmIYsCD90IdEgBeN_eeUodwrc2Bk4pd8FbbWO5xbpQVIbT4M3Laj2RB6SdYWkBj3pTqr7FIRqOEGHsFeaD4yue0qQeL3DRL0h8e-XMtUvqtzk3S-PKlHNY3u1YUfIzrOj7cVUY8lqnWzdKapQIRw",
        imageAlt:
          "interior view of a minimalist dining room with large oak table and soft sunlight filtering through sheer curtains",
        aspect: "portrait",
      },
    ],
  },
  {
    layout: "three-equal",
    projects: [
      {
        number: "03",
        title: "Marylebone Loft",
        category: "Interior Architecture",
        imageUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuCcaxIHXS3dGazE04aDrlqgaLq4RMcjQbrVu932mqdHAA6ZOaVtD6D_4t3PRHdK_G_rqdoTOXUcHgLnapCcQJ8JKrKNHSftKbLp16HpTjy0A1KNEsZbzpOjh7FDWdUwXOmrGJY07fk2L_UGZArvKlRh2-imNeN5TUhVKomli4CxLI-uQnvlnabA-Lni8PPnLEEz0RRLaRbX0f5demSs6FgieIO27AQsPnLIQ2oxCMZeJGgYos7MUkge9jderXaPv49xyHTXpzz2eQE",
        imageAlt:
          "close up architectural detail of stone joints and shadow play on a modern facade",
        aspect: "square",
      },
      {
        number: "04",
        title: "Camden Studio",
        category: "Creative Workspace",
        imageUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuCkmiFuUoFS_gNnQWo2PwVznodNmWvGMY9-jK3zDh_8zl_yWHejw6f2-y383RDZvdhBoFKN5fbURQ99nPKW92k1pL_vPPfOvcUscHLbHpwfkOeq82V1Ori2sHYSppiFal1ijqWONH7WTNNpi4U1xvkcaYco5Sq3LM8bZ03SDbx6LUPlDGkOe3NsPa4cPRwiem7faYrdfwoFkcPY76veoTZVqi_oHTm8rq11YMOkdp4fvrv928y6uxwcfRWwLi-SLUFhPKF3FaQmni8",
        imageAlt:
          "modern minimalist kitchen with marble countertops and hidden cabinetry in soft grey tones",
        aspect: "square",
      },
      {
        number: "05",
        title: "Highgate Pavilion",
        category: "New Build",
        imageUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBb-CknfK0dBtzZvdAlA_kpPgQwkInlwfcAuS_gQBiQaskfQu8guej2d01CtGdsbFVx5HnKMuWGRe8-PlT_fyVCez8bCltdXWmLwI2ppxF0PEw1457zVug3ZZdiTgHGYLfbYHvYGv0l6kv1C2bH-Vd07RUP5r3eIzEObFWRwpnf20mfEB1-FwGb5qoxFs64m6pvSNcCMUaDLl-a-I-LCohB4SchEwRnsL8iTCLUcgMAQWBzNVhb9q6rI0Ef2VusH3WF2Z66M09hDAQ",
        imageAlt:
          "exterior of a modern timber clad annex in a lush green garden setting",
        aspect: "square",
      },
    ],
  },
  {
    layout: "small-large",
    projects: [
      {
        number: "06",
        title: "Brutalist Sanctuary",
        category: "Renovation \u00B7 2022",
        imageUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBHNh9hs-yI2Mt5K9-O7XgrhJDYfPYcgowgiLXhxTwjdMY3SN_IHNvKIFd5ipP0xbjKSUMCKGlbM1itsOSawJgs_hMUhpRPOOzTgrC9bozEis0K4Hm9z1EZrHr3Z_3hNcauFc2Mn8HrtVYWfIkNqQynu_86JUQtJRZfFuuIo-k9QNipu3JUCTWNVAESfcdFk2sRP1PpPpIRnOZ33Z_AsJ8TP1qYkNI_-E8s_hEbCpsik20QciMP6RNB9Ew-O1RjA32JGqQyog8VjSU",
        imageAlt:
          "vertical architectural shot of a spiraling concrete staircase with dramatic top lighting",
        aspect: "portrait",
      },
      {
        number: "07",
        title: "Cotswolds Retreat",
        category: "Residential Architecture",
        imageUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBEySO6lxzGHTzNTgbD_r6qcIJg08XQDGqiz_UrRAt7s0YDAkW0OdYkV5ymgJFjOjQ9bXveqhTu3V6eZmVEJtMLCfnY9zWr82qlmEkBl8YOf0GfldASHp3gDngipmRThXn62kQAE4KK9ATQpm5iJ_pEUmLU6aXjy34ggtBddxa78u62HSi9W2Yu79LZFWfCjBIfgjzaDOPls4wbp01z0LBNn_0NJREIoebwCWB-75dTzNIaXOgcgs-809NS79Torf5uLnXy4yrL6NM",
        imageAlt:
          "wide shot of a contemporary open plan living area with floor to ceiling windows overlooking a serene landscape",
        aspect: "video",
      },
    ],
  },
];

export const PULL_QUOTE =
  "\u201CGood design is not about the building. It is about the life that happens inside it.\u201D";

export const STUDIO_CONTENT = {
  label: "The Studio",
  heading: "Architecture rooted in restraint.",
  paragraphs: [
    "Founded in London, Forme Studio is a design-led practice focused on the intersection of modern utility and timeless craftsmanship.",
    "We believe that luxury is found in the quality of light, the honesty of materials, and the precision of the detail. Each project is a collaboration between site, client, and craft.",
  ],
  imageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB2vTT3375fDvC2LIbdbmLcry3xvDYmuZf-ZFDqimsDEGf265yKrMJg71OHLSaFxdw12cqH4CPZRHjMMDv1nRyZ04-hVVxpZqni1_gQnvihc8aw8Lb5h0mwQ_NycxwMvkhnESU4-TrbXesy9ll0cPBpRN13OqcIRCglLR2vhx94i_trvEcJOcnD3kuiIzYqfAF9eZCV6dIGNAXHLFfISTqR8MFj2x2oqW2Uv5VRPNDFP4l7c6U4UcIdHCS2Pj6YnU17fimcJKO6wIY",
  imageAlt:
    "architectural office with drafting tables, physical models, and large windows in an industrial space",
};

export const SERVICES: Service[] = [
  {
    number: "01",
    title: "Architectural Design",
    description:
      "Full architectural services from concept to completion for residential and commercial sites.",
  },
  {
    number: "02",
    title: "Interior Architecture",
    description:
      "Bespoke joinery, spatial reconfiguration, and detailed interior material specifications.",
  },
  {
    number: "03",
    title: "Heritage & Conservation",
    description:
      "Sensitive restoration and adaptation of listed buildings and historical structures.",
  },
  {
    number: "04",
    title: "Planning Consultancy",
    description:
      "Navigating complex London planning regulations and heritage consents.",
  },
  {
    number: "05",
    title: "FF&E Curation",
    description:
      "Sourcing of furniture, lighting, and art to complete the architectural vision.",
  },
];

export const PRESS_PUBLICATIONS: PressPublication[] = [
  { name: "Wallpaper*" },
  { name: "Architectural Digest" },
  { name: "Dezeen" },
  { name: "The World of Interiors" },
  { name: "Financial Times" },
];

export const PRESS_QUOTE =
  "\u201CForme Studio represents a new wave of London practitioners where heritage and modernism coexist in quiet harmony.\u201D \u2014 Dezeen Editorial";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "1",
    title: "Discovery & Research",
    description:
      "Understanding the site, its history, and the specific daily rituals of the client.",
  },
  {
    number: "2",
    title: "Conceptual Framing",
    description:
      "Distilling the research into a singular architectural vision and material palette.",
  },
  {
    number: "3",
    title: "Refined Precision",
    description:
      "Detailed technical drawings and coordination with skilled specialist craftsmen.",
  },
  {
    number: "4",
    title: "Realisation",
    description:
      "On-site management to ensure the physical building matches the initial intent.",
  },
];

export const PROCESS_IMAGE = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBf1UGQVi9p6k6gtp5xnOaTtOE73UGOLxrl_bSKf3j-3FKIMx4AOJknUcG3ISCrfEnh4x1enPp_yjX_H5LRpwiqPoijYWpmF0uwSp5K9G8FRf0GxL1wiS2_2onM0hbb-7hF7RZ1d59Mneeh6gaVRKR1k3WrIXb-f2DAbleoML23zaUkYzJH_vRhqCe8rScc3nRNLjVJ3yScYzF__0JzHdTPbsuFt-pYHKH7gBUTmHMuSoln1qmur_rOGKmFI5NNB00uNX1EK8wz5Ww",
  alt: "vertical detail of physical architectural model made from balsa wood and card on a white studio background",
};

export const AWARDS: Award[] = [
  { label: "RIBA Award", title: "Residential Excellence 2023" },
  { label: "Interior Design Excellence", title: "Best Studio Interior 2022" },
  { label: "Dezeen Awards", title: "Emerging Architect Shortlist 2021" },
];

export const CONTACT_HEADING = "Start a conversation.";
export const CONTACT_DESCRIPTION =
  "We are always interested in new projects and collaborations. Visit our studio or reach out digitally.";

export const CONTACT_INFO: ContactInfo[] = [
  {
    label: "Email",
    value: "hello@formestudio.com",
    href: "mailto:hello@formestudio.com",
    type: "email",
  },
  {
    label: "Phone",
    value: "+44 (0) 20 7123 4567",
    href: "tel:+442071234567",
    type: "phone",
  },
  {
    label: "Studio",
    value: "Unit 4, The Mews, Hackney, London E8 2JP",
    type: "address",
  },
];

export const CONTACT_FORM_FIELDS: FormField[] = [
  { name: "fullName", label: "Full Name", type: "text", required: true },
  { name: "email", label: "Email Address", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", half: true },
  { name: "projectType", label: "Project Type", type: "text", half: true },
  { name: "brief", label: "Brief", type: "textarea" },
  { name: "referral", label: "Referral", type: "text" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  { text: "Forme Studio \u00B7 Est. 2016" },
  { text: "Architecture & Interior Design \u00B7 London" },
  { text: "Website by ", highlight: "Revlio Studio" },
];

export const MODAL_SUCCESS_MESSAGE =
  "Thank you! We\u2019ll be in touch within 2 hours.";
export const MODAL_LOADING_MESSAGE = "Sending your request...";

export const SECTION_IDS = {
  work: "work",
  studio: "studio",
  process: "process",
  journal: "journal",
  contact: "contact",
} as const;
