// A plain-text summary of the site for AI assistants and search engines (llmstxt.org),
// built from the same project lists as the homepage.
import type { APIRoute } from "astro";
import { openSourceProjects, studioProjects } from "../data/projects";

const list = (projects: readonly { title: string; href: string; description: string }[]) =>
    projects.map(({ title, href, description }) => `- [${title}](${href}): ${description}`).join("\n");

export const GET: APIRoute = () =>
    new Response(
        `# Edin Abazi

> Founder, design & GTM engineer. Edin helps companies figure out how they go to market, then designs and builds it: the positioning, the brand, the website, and the GTM engineering behind it all.

Edin co-founded Raze, a brand and web studio, and does most of this work through it. Over the past 12 years Edin has worked with companies like UpKeep, Emotive, Doctronic, Animalz, and GrowthX, and helped out on projects for Webflow, Ramp, Surge, Abnormal, and Augment Code.

## Studio work

${list(studioProjects)}

## Open source work

${list(openSourceProjects)}

## Contact

- [Email](mailto:hello@edinabazi.com)
- [LinkedIn](https://www.linkedin.com/in/edinabazi)
- [GitHub](https://github.com/edinabazi)
`,
        { headers: { "Content-Type": "text/plain; charset=utf-8" } },
    );
