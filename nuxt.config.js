/* eslint-disable no-unused-vars */
import redirectSSL from 'redirect-ssl'
import arabic from './locales/ar.json'
import english from './locales/en.json'
import hindi from './locales/hi.json'
import urdu from './locales/ur.json'
require('dotenv').config()

let apiOrigin = ''
if (process.env.Base_URL) {
  try {
    apiOrigin = new URL(process.env.Base_URL).origin
  } catch (e) {}
}
let assetsOrigin = ''
if (process.env.Assets_URL) {
  try {
    assetsOrigin = new URL(process.env.Assets_URL).origin
  } catch (e) {}
}

export default {
  mode: 'universal',
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: 'lets-go',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.png' }]
  },
  hooks: {
    render: {
      beforeResponse (url, result, context) {
        context.res.setHeader(
          'Content-Security-Policy',
          // "default-src 'https://api.payit.ae/assets'",
          // "font-src 'silf.https://api.payit.ae/assets'",
          "frame-src 'https://api.payit.ae/assets'",
          "img-src 'https://api.payit.ae/assets'",
          "manifest-src 'https://api.payit.ae/assets'",
          "media-src 'https://api.payit.ae/assets'",
          "object-src 'https://api.payit.ae/assets'",
          "script-src 'https://api.payit.ae/assets'",
          "style-src 'https://api.payit.ae/assets'",
          "worker-src 'https://api.payit.ae/assets'"
        )
        context.res.setHeader(
          'Cache-Control',
          'max-age=604800, must-revalidate'
        )
        context.res.setHeader(
          'Permissions-Policy',
          ' accelerometer=(), camera=(), microphone=(), geolocation=(), usb=()'
        )
      }
    }
  },
  // apollo: {
  //   clientConfigs: {
  //     default: {
  //       httpEndpoint: process.env.GRAPH_URL
  //     }
  //   },
  //   errorHandler: '~/plugins/errorhandler.apollo.js'
  // },
  env: {
    GRAPH_URL: process.env.GRAPH_URL,
    Assets_URL: process.env.Assets_URL
  },
  axios: {
    baseURL: process.env.Base_URL
  },
  serverMiddleware: [
    // redirectSSL.create({ enabled: process.env.MODE === "production" }),
  ],

  server: {
    host: '0.0.0.0',
    port: 80
  },
  // Global CSS: https://go.nuxtjs.dev/config-css

  css: [
    '@/assets/scss/main.scss',
    '@/assets/fonts/CoHeadlineCorp-Regular/style.css',
    '@/assets/fonts/sf-pro-display-font/style.css',
    '@/assets/fonts/Cairo/style.css',
    '@/assets/fonts/Raleway/style.css',
    '@/assets/fonts/Roboto/style.css',
    '@fortawesome/fontawesome-svg-core/styles.css'
  ],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    '~/plugins/direction-control',
    '~/plugins/fontawesome.js',
    '~/plugins/gtm',
    '~/plugins/ip'
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    '@nuxtjs/dotenv'
    // https://go.nuxtjs.dev/eslint
    // '@nuxtjs/eslint-module'
  ],
  // Google Tag manager
  gtm: {
    id: 'GTM-PQPXFNLB',
    scriptDefer: true,
    pageTracking: true,
    enabled: true
  },
  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    '@nuxtjs/sitemap',
    '@nuxtjs/gtm',
    '@nuxtjs/axios',
    // https://go.nuxtjs.dev/bootstrap
    'bootstrap-vue/nuxt',
    'nuxt-helmet',
    [
      'nuxt-i18n',
      {
        detectBrowserLanguage: false,
        seo: true,
        vueI18nLoader: true,
        strategy: 'prefix',
        locales: [
          {
            code: 'ar',
            name: 'AR',
            iso: 'ar-EG',
            dir: 'rtl'
          },
          {
            code: 'en',
            name: 'EN',
            iso: 'en-US',
            dir: 'ltr'
          },
          {
            code: 'hi',
            name: 'HI',
            iso: 'hi-IN',
            dir: 'ltr'
          },
          {
            code: 'ur',
            name: 'UR',
            iso: 'ur-PK',
            dir: 'rtl'
          }
        ],
        defaultLocale: 'ar',
        vueI18n: {
          fallbackLocale: 'ar',
          messages: {
            en: english,
            ar: arabic,
            hi: hindi,
            ur: urdu
          }
        }
      }
    ]
  ],
  helmet: {
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],

        'connect-src': [
          "'self'",
          'https://api.payit.ae',
          'https://analytics.tiktok.com',
          'https://tr.snapchat.com/p',
          'https://tr6.snapchat.com',
          'https://px.ads.linkedin.com',
          'https://analytics.google.com',
          ...(apiOrigin ? [apiOrigin] : [])
        ],

        'img-src': [
          "'self'",
          'data:',
          'https://api.payit.ae',
          ...(assetsOrigin ? [assetsOrigin] : [])
        ],

        upgradeInsecureRequests: []
      }
    }
    //   context.res.setHeader("Content-Security-Policy",
    //   // "default-src 'https://api.payit.ae/assets'",
    //   "connect-src 'https://api.payit.ae,https://analytics.tiktok.com,https://tr.snapchat.com/p,https://tr6.snapchat.com,https://px.ads.linkedin.com,https://analytics.google.com'",
    //   "font-src 'https://api.payit.ae/assets'",
    //   "frame-src 'https://api.payit.ae/assets'",
    //   "img-src 'https://api.payit.ae/assets'",
    //   "manifest-src 'https://api.payit.ae/assets'",
    //   "media-src 'https://api.payit.ae/assets'",
    //   "object-src 'https://api.payit.ae/assets'",
    //   "script-src 'https://api.payit.ae/assets'",
    //   "style-src 'https://api.payit.ae/assets'",
    //   "worker-src 'https://api.payit.ae/assets'",
    /*
    frameguard: false,
    ...
    */
  },
  sitemap: {
    path: '/sitemapindex.xml',
    defaults: {
      changefreq: 'daily',
      priority: 1,
      lastmod: new Date()
    },
    sitemaps: [
      {
        defaults: {
          changefreq: 'daily',
          priority: 1,
          lastmod: new Date()
        },
        path: '/sitemap.xml'
        // ...
      }
    ]
  },
  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    // extend(config, ctx) {
    //   config.module.rules.push({
    //     enforce: 'pre',
    //     test: /\.(js|vue)$/,
    //     loader: 'eslint-loader',
    //     exclude: /(node_modules)/,
    //     options: {
    //       fix: true
    //     }
    //   })
    // }
    loaders: {
      sass: {
        implementation: require('sass'),
        sassOptions: {
          silenceDeprecations: [
            'legacy-js-api',
            'mixed-decls',
            'abs-percent',
            'color-functions',
            'global-builtin',
            'import'
          ]
        }
      },
      scss: {
        implementation: require('sass'),
        sassOptions: {
          silenceDeprecations: [
            'legacy-js-api',
            'mixed-decls',
            'abs-percent',
            'color-functions',
            'global-builtin',
            'import'
          ]
        }
      }
    }
  }
}
