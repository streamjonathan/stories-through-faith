import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy("css");

  // Template docs are not site pages.
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("TEMPLATE-CHANGES.md");

  // Posts collection, newest first.
  eleventyConfig.addCollection("posts", (collectionApi) =>
    collectionApi.getFilteredByTag("posts").sort((a, b) => b.date - a.date)
  );

  // Short, human-readable date, e.g. "4 December 2026".
  eleventyConfig.addFilter("readableDate", (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  });

  // RFC 3339 date for the feed.
  eleventyConfig.addFilter("rfc3339", (date) => new Date(date).toISOString());

  return {
    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
  };
}
