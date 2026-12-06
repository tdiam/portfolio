import svgLoader from 'vite-svg-loader'

const pageCacheOpts = {
  swr: 1 * 60 * 60,
  maxAge: 24 * 60 * 60,
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxt/content",
    "@nuxt/image",
    "@nuxtjs/google-fonts",
    "@nuxtjs/tailwindcss",
    "@nuxt/icon",
    "nuxt-llms",
  ],
  content: {
    // https://content.nuxtjs.org/api/configuration
  },
  image: {},
  vite: {
    plugins: [svgLoader()],
    build: {
      rolldownOptions: {
        checks: { bundlerTimings: false },
      },
    },
  },
  postcss: {
    plugins: {
      'tailwindcss/nesting': false,
      'postcss-nesting': {},
    },
  },
  routeRules: {
    "/": pageCacheOpts,
    "/about": pageCacheOpts,
    "/projects/**": pageCacheOpts,
    "/contact": pageCacheOpts,
  },
  nitro: {
    // Dokploy build containers can OOM during Nitro minification
    minify: false,
    rollupConfig: {
      onwarn(warning, defaultHandler) {
        if (warning.code === 'INVALID_ANNOTATION') return
        defaultHandler(warning)
      },
    },
  },
  googleFonts: {
    download: false,
    families: {
      Raleway: {
        wght: [300, 400, 500, 600, 700, 800],
        ital: [500],
      },
    },
  },
  compatibilityDate: "2026-11-02",
  llms: {
    domain: 'https://portfolio.tdiam.me',
    title: 'Portfolio - Theo Diamantidis',
    sections: [
      {
        title: 'Experience',
        contentCollection: 'content',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/cv/experience%' },
        ],
      },
      {
        title: 'Education',
        contentCollection: 'content',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/cv/education%' },
        ],
      },
      {
        title: 'Projects',
        contentCollection: 'content',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/projects%' },
        ],
      },
    ],
  },
});
