import type { Education } from "../src/lib/content/schemas.ts";
import type { Raw } from "../src/lib/i18n.ts";

export const education: Raw<Education>[] = [
  {
    id: "engineering-degree",
    title: {
      en: "Engineering degree (Diplôme d’Ingénieur d’État), Computer Engineering",
      fr: "Diplôme d’Ingénieur d’État, Génie informatique",
    },
    institution: {
      en: "Mohammed VI International Academy of Civil Aviation (AIAC), Nouaceur",
      fr: "Académie Internationale Mohammed VI de l’Aviation Civile (AIAC), Nouaceur",
    },
    startYear: 2021,
    endYear: 2025,
  },
  {
    id: "preparatory-classes",
    title: { en: "Preparatory classes for engineering schools, Mathematics and Physics", fr: "Classes préparatoires, Mathématiques et Physique" },
    institution: "CPGE Tétouan",
    startYear: 2019,
    endYear: 2021,
  },
];
