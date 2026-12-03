# RoboCup Soccer Simulation 2D website

This is the source of [rcsoccersim.github.io](https://rcsoccersim.github.io/), built with [Docusaurus](https://docusaurus.io/).

## Running it locally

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

The result goes into the `build` folder, and `npm run serve` lets you browse it. The build fails if any internal link is broken, so it's worth running before you open a pull request.

## Publishing

You don't need to deploy anything by hand. Every push to `master` is built and published to GitHub Pages by GitHub Actions, and every pull request gets a test build, so you'll see in the pull request whether your change builds.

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
