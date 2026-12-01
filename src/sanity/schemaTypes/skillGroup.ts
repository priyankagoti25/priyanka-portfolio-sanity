import { defineField, defineType } from "sanity";

export const skillGroupSchema = defineType({
  name: "skillGroup",
  title: "Skill Group",
  type: "document",
  fields: [
    defineField({
      name: "category",
      title: "Category Name",
      type: "string",
      description: 'e.g. "Frontend", "Backend", "AI Tools"',
      validation: (R) => R.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description:
        "One or two sentences shown on the card. Leave empty to use the default text.",
    }),
    defineField({
      name: "color",
      title: "Dot Color (hex)",
      type: "string",
      description: "e.g. #c8956c",
      initialValue: "#2bd69f",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 99,
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      validation: (R) => R.required().min(1),
    }),
  ],
  preview: { select: { title: "category" } },
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
