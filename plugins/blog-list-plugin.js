// SPDX-License-Identifier: MIT
const fs = require("fs");
const path = require("path");
const globby = require("globby");
const matter = require("gray-matter");
const { imageSize } = require("image-size");

function getDescription(data, content) {
  try {
    if (data.description) {
      return data.description;
    }
    // after --- and before <!-- truncate -->
    var desc = content.split("---")[2];
    desc = desc.split("<!-- truncate -->")[0];
    desc = desc.replace(/<[^>]*>?/gm, "");
    desc = desc.replace(/\*\*/g, ""); // the cards show plain text, not Markdown bold
    desc = desc.replace(/\n/g, " ");
    desc = desc.replace(/\s+/g, " ").trim();
    desc = desc.substring(0, 160);
    desc = desc + "...";
    return desc;
  } catch (e) {
    return "";
  }
}

function getHomeImage(data) {
  var image = data.homePageImage || null;
  if (image) {
    if (image.startsWith("http")) {
      image = image;
    } else {
      image = "img/blog/" + image;
      // check image exists
      if (!fs.existsSync(path.join("./static/", image))) {
        console.log("Image not found: " + image);
        image = null;
      }
    }
  }
  return image;
}

// "cover" crops the image to fill its card; "contain" shows it whole, for
// images whose shape is too far from the card's (square flyers, wide logos)
function getHomeImageFit(image) {
  if (!image || image.startsWith("http")) {
    return "cover";
  }
  try {
    const { width, height } = imageSize(
      fs.readFileSync(path.join("./static/", image)),
    );
    const ratio = width / height;
    return ratio < 1.3 || ratio > 2 ? "contain" : "cover";
  } catch (e) {
    return "cover";
  }
}

function getHomePageTitle(data) {
  var homePageTitle = data.homePageTitle;
  if (homePageTitle) {
    return homePageTitle;
  }
  return data.title.substring(0, 50) + "...";
}

function shouldBeOnHomePage(data, image, shortTitle, description) {
  var addToHomepage = data.addToHomepage || false;
  if (!image || !shortTitle || !description) {
    addToHomepage = false;
  }
  return addToHomepage;
}

function getPostDate(data, fullPath) {
  if (data.date) {
    const frontMatterDate = new Date(data.date);
    if (!Number.isNaN(frontMatterDate.getTime())) {
      return frontMatterDate;
    }
  }

  return new Date(fs.statSync(fullPath).mtime);
}

module.exports = function () {
  return {
    name: "blog-list-plugin",
    async loadContent() {
      const blogDir = path.resolve(__dirname, "../blog");
      const filePaths = await globby(["**/*.{md,mdx}"], { cwd: blogDir });

      const posts = filePaths.map((relativePath) => {
        const fullPath = path.join(blogDir, relativePath);
        const content = fs.readFileSync(fullPath, "utf-8");
        const { data } = matter(content);
        const date = getPostDate(data, fullPath);
        var homePageImage = getHomeImage(data);
        var description = getDescription(data, content);
        var homePageTitle = getHomePageTitle(data);
        var addToHomepage = shouldBeOnHomePage(data, homePageImage, homePageTitle, description);
        return {
          title: data.title,
          fileLink: `/blog/${relativePath.replace(/\.(md|mdx)$/, "")}`,
          description: description, // Add description
          date: date, // Add date
          author: data.author, // Add author
          tags: data.tags || [], // Add tags
          permalink: `/blog/${
            data.slug || relativePath.replace(/\.(md|mdx)$/, "")
          }`, // Add slug
          addToHomepage: addToHomepage,
          homePageImage: homePageImage,
          homePageImageFit: getHomeImageFit(homePageImage),
          homePageTitle: homePageTitle,
        };
      });
      console.log(posts);
      // Sort posts by date, newest first
      posts.sort((a, b) => new Date(b.date) - new Date(a.date));

      return posts;
    },
    async contentLoaded({ content, actions }) {
      const { setGlobalData } = actions;
      setGlobalData({ posts: content });
    },
  };
};