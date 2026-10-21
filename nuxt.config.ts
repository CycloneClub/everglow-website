import process from 'node:process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createSeoManifest } from './scripts/seo-metadata.mjs'

const seoManifest = createSeoManifest(process.cwd(), process.env.BASE_URL || 'https://everglowmod.com')
const seoPublicDir = resolve('.data/seo-public')
mkdirSync(seoPublicDir, { recursive: true })
writeFileSync(resolve(seoPublicDir, 'indexnow-manifest.json'), JSON.stringify(seoManifest))

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxtjs/color-mode',
    '@nuxt/fonts',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@nuxt/content',
    '@nuxt/image',
  ],
  ssr: true,
  devtools: {
    enabled: true,
    componentInspector: false,
  },
  app: {
    baseURL: '/',
    head: {
      meta: [
        {
          name: 'author',
          content: 'Dream Chaser Group',
        },
        {
          name: 'keywords',
          content: 'Everglow,流光无际,tmodloader-mod,Terraria,泰拉瑞亚',
        },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/favicon.ico',
        },
        {
          rel: 'icon',
          type: 'image/png',
          href: '/icon.png',
          sizes: '80x80',
        },
      ],
      noscript: [
        {
          // children: 'JavaScript is required', // @BreakingChanges
        },
      ],
    },
    keepalive: true,
    layoutTransition: false,
    pageTransition: false,
    rootAttrs: {
      id: '__nuxt',
    },
  },
  css: ['@callmebill/lxgw-wenkai-web/lxgwwenkai-regular/result.css'],
  router: {
    options: {
      hashMode: false,
    },
  },
  site: {
    name: 'Everglow',
    url: 'https://everglowmod.com',
  },
  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    globalName: '__EVERGLOW_COLOR_MODE__',
    componentName: 'ColorScheme',
    classPrefix: 'everglow-',
    classSuffix: '-mode',
    storage: 'cookie',
    storageKey: process.env.COLOR_MODE_STORAGE_KEY,
  },
  content: {
    build: {
      markdown: {
        toc: {
          depth: 5,
        },
        remarkPlugins: {
          'remark-emoji': {
            options: {
              emoticon: true,
            },
          },
        },
        highlight: {
          theme: {
            default: 'dark-plus',
            light: 'light-plus',
            dark: 'dark-plus',
            sepia: 'monokai',
          },
          langs: [
            'json',
            'js',
            'ts',
            'html',
            'css',
            'vue',
            'shell',
            'mdc',
            'md',
            'yaml',
            'c',
            'cpp',
            'java',
            'csharp',
          ],
        },
      },
    },
    experimental: {
      sqliteConnector: 'native',
    },
  },
  runtimeConfig: {
    public: {
      colorModeStorageKey: process.env.COLOR_MODE_STORAGE_KEY,
      seoModifiedAt: Object.fromEntries(Object.entries(seoManifest.pages).filter(([, page]) => page.lastmod).map(([path, page]) => [path, page.lastmod])),
    },
  },
  routeRules: {
    '/api/bilibili-videos': { sitemap: false },
    // Plain locale dictionaries are prerendered at content-hashed URLs.
    '/_i18n/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' }, sitemap: false },
    '/indexnow-manifest.json': { headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' }, sitemap: false },
    '/indexnow-key.txt': { headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' }, sitemap: false },
  },
  compatibilityDate: '2026-08-03',
  nitro: {
    // preset: 'node-server',
    publicAssets: [{ dir: seoPublicDir, maxAge: 0 }],
    // This browser controller is serialized into SSR HTML. Bundle its source
    // into the server instead of externalizing a workspace-relative JS import.
    externals: { inline: [resolve('app/utils/site-loading-bootstrap.js')] },
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // api: 'modern', // @BreakingChanges
        },
      },
    },
  },
  typescript: {
    typeCheck: true,
    strict: false,
  },
  hooks: {
    // @nuxtjs/mdc 0.22.2 adds pnpm-specific aliases that Vite 8 cannot resolve.
    // Remove them after all modules have extended the Vite configuration.
    'vite:configResolved': (config) => {
      if (Array.isArray(config.optimizeDeps?.include)) {
        config.optimizeDeps.include = config.optimizeDeps.include.filter(
          dependency => !dependency.startsWith('@nuxtjs/mdc > '),
        )
      }
    },
  },
  aiReady: {
    enabled: true,
    contentSignal: {
      search: true,
      contentUsage: true,
      aiInput: true,
      aiTrain: false,
    },
  },
  eslint: {
    checker: {
      configType: 'flat',
    },
    config: {
      stylistic: {
        commaDangle: 'always-multiline',
      },
      tooling: true,
      typescript: true,
    },
  },
  fonts: {
    families: [
      {
        name: 'Sarasa Mono SC',
        src: '/fonts/sarasa/SarasaMonoSC-Regular.ttf',
        weight: 400,
        style: 'normal',
        display: 'swap',
        preload: false,
        global: true,
      },
      {
        name: 'Sarasa Mono HC',
        src: '/fonts/sarasa/SarasaMonoHC-Regular.ttf',
        weight: 400,
        style: 'normal',
        display: 'swap',
        preload: false,
        global: true,
      },
      {
        name: 'Alverata CYR',
        src: '/fonts/alverata/AlverataCYR-Medium.woff2',
        weight: 500,
        style: 'normal',
        display: 'swap',
        preload: false,
        global: true,
      },
      {
        name: 'Inter',
        fallbacks: ['Arial', 'Helvetica'],
      },
      {
        name: 'Source Han Serif SC',
        src: '/fonts/source-han-serif/SourceHanSerifCN-Regular.otf',
        weight: 400,
        style: 'normal',
        display: 'swap',
        preload: false,
        global: true,
      },
      {
        name: 'Source Han Serif TC',
        src: '/fonts/source-han-serif/SourceHanSerifTW-Regular.otf',
        weight: 400,
        style: 'normal',
        display: 'swap',
        preload: false,
        global: true,
      },
      {
        // Loaded from the local, Unicode-subsetted webfont package above.
        name: 'LXGW WenKai',
        provider: 'none',
      },
      {
        name: 'Abel',
        provider: 'bunny',
      },
      {
        name: 'Satoshi',
        provider: 'fontshare',
        weights: [400, 500],
      },
      {
        name: 'Kode Mono',
        provider: 'none',
      },
      {
        name: 'Oswald',
        fallbacks: ['Times New Roman'],
      },
      {
        name: 'Aleo',
        provider: 'adobe',
      },
      {
        name: 'Barlow Semi Condensed',
        provider: 'adobe',
      },
      {
        name: 'Barlow',
        preload: true,
      },
      {
        name: 'Roboto Mono',
        provider: 'fontsource',
      },
      {
        name: 'Roboto Flex',
        provider: 'fontsource',
      },
      {
        name: 'Public Sans',
        src: '/fonts/Public-Sans.woff',
      },
      {
        name: 'Noto Sans SC',
        provider: 'fontsource',
        global: true,
        preload: false,
        weights: [400, 500, 700],
        styles: ['normal'],
        subsets: ['latin', 'chinese-simplified'],
      },
      {
        name: 'Noto Sans TC',
        provider: 'fontsource',
        global: true,
        preload: false,
        weights: [400, 500, 700],
        styles: ['normal'],
        subsets: ['latin', 'chinese-traditional'],
      },
      {
        name: 'JetBrains Mono',
        src: '/fonts/JetBrains-Mono.woff2',
      },
    ],
    defaults: {
      weights: [400],
      styles: ['normal', 'italic'],
      subsets: [
        'cyrillic-ext',
        'cyrillic',
        'greek-ext',
        'greek',
        'vietnamese',
        'latin-ext',
        'latin',
      ],
    },
    // fallbacks: { // @BreakingChanges
    //   'serif': ['Times New Roman'],
    //   'sans-serif': ['Arial'],
    //   'monospace': ['Courier New'],
    // },
    providers: {
      google: false,
      googleicons: false,
    },
    adobe: {
      id: ['sij5ufr', 'grx7wdj'],
    },
    processCSSVariables: true,
  },
  i18n: {
    baseUrl: process.env.BASE_URL || 'https://everglowmod.com',
    experimental: {
      prerenderMessages: true,
    },
    // langDir: './lang', // @BreakingChanges
    locales: [
      {
        code: 'zh-cn',
        language: 'zh-CN',
        file: 'zh-CN.ts',
      },
      {
        code: 'zh-hk',
        language: 'zh-HK',
        file: 'zh-HK.ts',
      },
      {
        code: 'en-us',
        language: 'en-US',
        file: 'en-US.ts',
      },
      {
        code: 'ja-jp',
        language: 'ja-JP',
        file: 'ja-JP.ts',
      },
      {
        code: 'ko-kr',
        language: 'ko-KR',
        file: 'ko-KR.ts',
      },
      {
        code: 'ru-ru',
        language: 'ru-RU',
        file: 'ru-RU.ts',
      },
    ],
    defaultLocale: 'zh-cn',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
  },
  robots: {
    allow: '/',
  },
  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'Dream Chaser Group',
      url: 'https://everglowmod.com',
      logo: 'https://everglowmod.com/images/hero/menu/logo.png',
    },
  },
  skewProtection: false,
})
