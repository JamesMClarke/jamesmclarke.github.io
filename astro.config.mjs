// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import pagefind from "astro-pagefind";
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://jamesmclarke.co.uk",
  base: "/",
  integrations: [mdx(), sitemap(), pagefind(), icon()],

  vite: {
    plugins: [tailwindcss()],
  },
});
