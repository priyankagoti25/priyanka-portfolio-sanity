import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

export default defineConfig({
  name: "priyanka-portfolio",
  title: "Priyanka Goti — Portfolio CMS",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // Singleton: About Me
            S.listItem()
              .title("About Me")
              .id("about")
              .child(
                S.document()
                  .schemaType("about")
                  .documentId("about-singleton")
              ),
            S.divider(),
            // Collections
            S.listItem().title("Projects").schemaType("project").child(
              S.documentTypeList("project").title("Projects").defaultOrdering([{ field: "order", direction: "asc" }])
            ),
            S.listItem().title("Skill Groups").schemaType("skillGroup").child(
              S.documentTypeList("skillGroup").title("Skill Groups").defaultOrdering([{ field: "order", direction: "asc" }])
            ),
            S.listItem().title("Experience").schemaType("experience").child(
              S.documentTypeList("experience").title("Experience").defaultOrdering([{ field: "order", direction: "asc" }])
            ),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
