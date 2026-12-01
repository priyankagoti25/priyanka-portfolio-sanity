import { defineField, defineType } from "sanity";

export const aboutSchema = defineType({
  name: "about",
  title: "About Me",
  type: "document",
  // Singleton — only one document of this type
  fields: [
    defineField({ name: "name", title: "Full Name", type: "string", validation: (R) => R.required() }),
    defineField({ name: "role", title: "Job Title", type: "string", initialValue: "Frontend Developer" }),
    defineField({ name: "tagline", title: "Hero Tagline", type: "string", description: "Short punchy line shown in the hero section" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "phone", title: "Phone (not shown on the website)", type: "string", hidden: true }),
    defineField({ name: "location", title: "Location", type: "string", initialValue: "Surat, Gujarat, India" }),
    defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
    defineField({ name: "github", title: "GitHub URL", type: "url" }),
    defineField({ name: "available", title: "Open to work? (the site always shows the full-time remote line)", type: "boolean", initialValue: true }),
    defineField({
      name: "bio",
      title: "Bio Paragraphs",
      type: "array",
      of: [{ type: "block" }],
      description: "Your about section bio — supports rich text",
    }),
    defineField({
      name: "photo",
      title: "Profile Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "stats",
      title: "Hero Stats",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "value", title: "Value", type: "string" }),
            defineField({ name: "label", title: "Label", type: "string" }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        },
      ],
    }),
    defineField({ name: "cvUrl", title: "CV / Resume URL", type: "url" }),
  ],
  preview: { select: { title: "name", subtitle: "role" } },
});
