# Contributing

Thanks for helping keep the RoboCup Soccer Simulation 2D website up to date! 🙏⚽ Contributions are welcome: news posts, competition pages, team description papers, and fixes to anything on the site. Every one of them helps the league's community.

## Questions and problems

To report a problem or suggest a change, open an [issue](https://github.com/rcsoccersim/rcsoccersim.github.io/issues). For a problem on the site, include the page's URL and what is wrong.

## Setting up

You need Node.js 18 or newer. Install the dependencies once:

```
npm ci
```

Then start the development server:

```
npm start
```

It opens the site in your browser and reloads it as you edit, so most changes show up right away.

To check that the site builds the way it will in production, run:

```
npm run build
```

The result goes into the `build` folder, and `npm run serve` lets you browse it. The build fails if any internal link is broken, so run it before you open a pull request.

## Adding news

News posts live in `blog/`, in one folder per year. To write a post for 2026, for example, create a Markdown file in `blog/2026/`.

Start the file with a front matter block like this one:

```markdown
---
title: How to add news?
date: 2026-07-02
tags: [robocup, soccersimulation]
authors: [nader-zare-ec]
---
A short summary of the news.

<!-- truncate -->

The rest of the post.
```

A few things to keep in mind:

- **Date**: always set `date`. Posts are sorted by it; without it the order is unpredictable.
- **Summary**: the text above `<!-- truncate -->` is what appears in the news list, so keep it short.
- **Tags**: every tag must be listed in `blog/tags.yml`. Add any new tag there first.
- **Authors**: every author must be listed in `blog/authors.yml`, and a post can have several. If you hold more than one role (say, organizing committee member and team leader), add a separate entry for each role, as the existing entries do.

### Showing a post on the homepage

To feature a post on the homepage, add these fields to its front matter:

```markdown
addToHomepage: true
homePageImage: howtoaddnews.png
homePageTitle: How to add news?
description: Learn how to add news to the RoboCup Soccer Simulation 2D League website.
```

- `addToHomepage` and `homePageImage` are required. Put the image in `static/img/blog/` and give only its file name (a full `https://` URL also works).
- `homePageTitle` and `description` are optional. Without them, the homepage uses a shortened post title and the summary above `<!-- truncate -->`.

If the image file isn't found, the post is quietly left off the homepage. The only sign is an "Image not found" line in the build output, so check that the post appears with `npm start`.

## Adding competition pages and papers

- **Competitions:** each year has a folder in `docs/competitions/RoboCup/` with its pages (committee members, information board, final ranking). Copy the previous year's folder as a starting point.
- **Papers:** each year has a folder `docs/papers/robocupYYYY/`. Put the team description PDFs in it and link them from its `index.md` with relative links.

The sidebars are generated from the folders, so new pages appear without editing `sidebars.ts`.

## Pull requests

1. Fork the repository and create a branch from `master`.
2. Keep each pull request to one topic, such as one news post or one year's papers.
3. Contributions are under the repository's licences (see `LICENSE`). A new code file starts with the one-line MIT SPDX licence comment that the existing code files have; any other new file must be matched by a path in `REUSE.toml`.
4. Run `npm run build` and make sure it passes. It is the only check CI runs.
5. Open the pull request against `master`. Once it is merged, the site is published automatically.
