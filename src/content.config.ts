import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/** Ensaios e trabalhos do portfólio (src/content/gallery/*.md) */
const gallery = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/gallery" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** fotos do ensaio (a 1ª é a capa) */
      images: z.array(image()).min(1),
      category: z.enum(["casamento", "ensaio", "retrato", "evento"]),
      tags: z.array(z.string()).default([]),
      year: z.number().int().min(1900).max(2100),
      location: z.string().optional(),
    }),
});

/** Especialidades do profissional (src/content/specialties/*.md) */
const specialties = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/specialties" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      icon: z.enum([
        "casamento",
        "ensaio",
        "retrato",
        "evento",
        "familia",
        "produto",
      ]),
      /** foto ilustrativa da especialidade (opcional) */
      image: image().optional(),
    }),
});

/** Avaliações do Google (src/content/reviews/*.md) */
const reviews = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/reviews" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      stars: z.number().int().min(1).max(5),
      date: z.coerce.date(),
      googleUrl: z.string().url(),
      /** true = aparece na página inicial (escolha as melhores) */
      featured: z.boolean().default(false),
      /** foto do trabalho citado (opcional); use com consentimento do cliente */
      image: image().optional(),
    }),
});

export const collections = { gallery, specialties, reviews };
