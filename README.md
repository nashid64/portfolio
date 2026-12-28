
# Portfolio

A personal portfolio built with Next.js, React, Tailwind CSS, and Framer Motion.

## Run it locally

1. Install the project dependencies with `npm install`.
2. Start the development server with `npm run dev`.
3. Open the local address printed in the terminal.

## Update your portfolio

Open [`data/portfolioData.js`](./data/portfolioData.js) to edit your profile,
contact links, projects, research, skills, education, and certification.

To add a project, copy one project object in the `projects` array and update its
title, category, group, description, technologies, highlights, and links. Use
one of the existing group values (`tooling`, `iot`, `android`, or `web`) so the
project appears under the right filter. Set `featured: "primary"` or
`featured: "secondary"` only when you want to highlight a project.

The site starts in dark mode. Visitors can use the sun/moon button in the
navigation to switch themes; their choice is saved in their browser.
