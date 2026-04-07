import { defineField, defineType } from "sanity";

export const experienceSchema = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      options: { list: [{ title: "Work", value: "work" }, { title: "Education", value: "education" }] },
      initialValue: "work",
      validation: (R) => R.required(),
    }),
    defineField({ name: "role", title: "Role / Degree", type: "string", validation: (R) => R.required() }),
    defineField({ name: "company", title: "Company / Institution", type: "string", validation: (R) => R.required() }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "startDate", title: "Start Date", type: "string", description: 'e.g. "Jul 2021"' }),
    defineField({ name: "endDate", title: "End Date", type: "string", description: 'e.g. "Aug 2025" or "Present"' }),
    defineField({
      name: "highlights",
      title: "Highlights",
      type: "array",
      of: [{ type: "string" }],
      description: "Key bullet points",
    }),
    defineField({
      name: "tech",
      title: "Technologies Used",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 99 }),
  ],
  preview: {
    select: { title: "role", subtitle: "company" },
    prepare({ title, subtitle }) {
      return { title, subtitle };
    },
  },
  orderings: [
    { title: "Display Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
});
