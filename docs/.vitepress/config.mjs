import {defineConfig} from 'vitepress'
import i18n from './i18n.mjs'

const SITE_URL = 'https://ayiyoyoyo.pages.dev'

const LOCALE_DEFS = [
    ['zh', '/zh/', '简体中文', 'zh-Hans', 'zh_CN'],
    ['zh-hant', '/zh-hant/', '繁體中文', 'zh-Hant', 'zh_TW'],
    ['en', '/en/', 'English', 'en-US', 'en_US'],
    ['ja', '/ja/', '日本語', 'ja-JP', 'ja_JP'],
    ['ko', '/ko/', '한국어', 'ko-KR', 'ko_KR'],
    ['de', '/de/', 'Deutsch', 'de-DE', 'de_DE'],
    ['fr', '/fr/', 'Français', 'fr-FR', 'fr_FR'],
    ['ru', '/ru/', 'Русский', 'ru-RU', 'ru_RU'],
]

function makeSidebar(prefix, t) {
    const L = p => `${prefix}${p}`
    return [
        {
            text: t.group_start,
            collapsed: false,
            items: [
                {text: t.item_intro, link: L('what-is-ayiyoyoyo')},
                {text: t.item_start, link: L('getting-started')},
                {text: t.item_download, link: L('download')},
                {text: t.item_compare, link: L('compare')},
                {text: t.item_ai, link: L('ai-create')},
                {text: t.item_cli, link: L('cli-args')},
                {text: t.item_dirs, link: L('dirs-and-files')},
            ],
        },
        {
            text: t.group_dev,
            collapsed: false,
            items: [
                {text: t.item_appchip, link: L('what-is-appchip')},
                {text: t.item_modes, link: L('run-modes')},
                {text: t.item_workflow, link: L('workflow')},
                {text: t.item_debug, link: L('debugging')},
                {text: t.item_packaging, link: L('packaging')},
                {text: t.item_update, link: L('appchip-update')},
                {text: t.item_advanced, link: L('advanced')},
                {text: t.item_faq, link: L('faq')},
            ],
        },
        {
            text: t.group_api,
            collapsed: false,
            items: [
                {text: t.item_jsapi, link: L('jsapi')},
                {text: t.js_appchip, link: L('jsapi/JsapiAppchip')},
                {text: t.js_autostart, link: L('jsapi/JsapiAutostart')},
                {text: t.js_clipboard, link: L('jsapi/JsapiClipboard')},
                {text: t.js_dialog, link: L('jsapi/JsapiDialog')},
                {text: t.js_download, link: L('jsapi/JsapiDownload')},
                {text: t.js_env, link: L('jsapi/JsapiEnv')},
                {text: t.js_fs, link: L('jsapi/JsapiFs')},
                {text: t.js_hotkey, link: L('jsapi/JsapiHotkey')},
                {text: t.js_http, link: L('jsapi/JsapiHttp')},
                {text: t.js_mainwin, link: L('jsapi/JsapiMainwin')},
                {text: t.js_notification, link: L('jsapi/JsapiNotification')},
                {text: t.js_process, link: L('jsapi/JsapiProcess')},
                {text: t.js_python, link: L('jsapi/JsapiPython')},
                {text: t.js_runtime, link: L('jsapi/JsapiRuntime')},
                {text: t.js_shell, link: L('jsapi/JsapiShell')},
                {text: t.js_storage, link: L('jsapi/JsapiStorage')},
                {text: t.js_sqlite3, link: L('jsapi/JsapiSqlite3')},
                {text: t.js_tray, link: L('jsapi/JsapiTray')},
            ],
        },
    ]
}

const searchLocales = {}
for (const def of LOCALE_DEFS) {
    const key = def[0]
    const t = i18n[key] || i18n.zh
    searchLocales[key] = {
        translations: {
            button: {buttonText: t.search_button, buttonAriaLabel: t.search_button},
            modal: {
                noResultsText: t.search_no_results,
                resetButtonTitle: t.search_reset,
                footer: {selectText: t.search_select, navigateText: t.search_navigate},
            },
        },
    }
}

const locales = {}
for (const [key, prefix, label, lang, ] of LOCALE_DEFS) {
    const t = i18n[key] || i18n.zh
    const L = p => `${prefix}${p}`
    locales[key] = {
        label,
        lang,
        link: prefix,
        description: t.site_desc,
        themeConfig: {
            langMenuLabel: t.lang_menu,
            returnToTopLabel: t.return_top,
            sidebarMenuLabel: t.menu,
            darkModeSwitchLabel: t.theme,
            lightModeSwitchTitle: t.theme_light,
            darkModeSwitchTitle: t.theme_dark,
            skipToContentLabel: t.skip,
            nav: [
                {text: t.nav_home, link: prefix},
                {text: t.nav_download, link: L('download')},
                {text: t.nav_docs, link: L('getting-started')},
                {text: t.nav_appchip, link: L('what-is-appchip')},
            ],
            docFooter: {prev: t.prev, next: t.next},
            footer: {message: t.footer_message, copyright: t.footer_copyright},
            outline: {label: t.outline},
            lastUpdated: {
                text: t.last_updated,
                formatOptions: {dateStyle: 'short', timeStyle: 'medium'},
            },
            sidebar: makeSidebar(prefix, t),
            socialLinks: [
                {icon: 'github', link: 'https://github.com/Chanix/ayiyoyoyo'},
            ],
        },
    }
}

export default defineConfig({
    title: 'ayiyoyoyo',
    description: i18n.zh.site_desc,
    sitemap: {hostname: SITE_URL},
    head: [
        ['link', {rel: 'icon', href: '/ayiyoyoyo.svg'}],
        ['meta', {name: 'author', content: 'Chanix@github'}],
        ['meta', {name: 'robots', content: 'index, follow, max-image-preview:large'}],
        ['meta', {name: 'googlebot', content: 'index, follow'}],
        [
            'script',
            {type: 'application/ld+json'},
            JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'SoftwareApplication',
                name: 'ayiyoyoyo',
                url: SITE_URL,
                description: i18n.zh.site_desc,
                applicationCategory: 'DeveloperApplication',
                operatingSystem: 'Windows, macOS, Linux',
                offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
                author: {'@type': 'Person', name: 'Chanix', url: 'https://github.com/chanix'},
                publisher: {
                    '@type': 'Organization',
                    name: 'ayiyoyoyo',
                    logo: {'@type': 'ImageObject', url: `${SITE_URL}/ayiyoyoyo.svg`},
                },
            }),
        ],
    ],
    transformPageData(pageData) {
        const rel = pageData.relativePath.replace(/\\/g, '/')
        const def = LOCALE_DEFS.find(d => rel.startsWith(d[0] + '/'))
        const key = def ? def[0] : 'en'
        const t = i18n[key] || i18n.zh
        const canonicalUrl = `${SITE_URL}/${rel}`
            .replace(/index\.md$/, '')
            .replace(/\.md$/, '.html')
        const title = pageData.frontmatter.title || 'ayiyoyoyo'
        const description = pageData.frontmatter.description || t.site_desc
        pageData.frontmatter.head = [
            ...(pageData.frontmatter.head || []),
            ['link', {rel: 'canonical', href: canonicalUrl}],
            ['meta', {property: 'og:type', content: 'website'}],
            ['meta', {property: 'og:site_name', content: 'ayiyoyoyo'}],
            ['meta', {property: 'og:title', content: title}],
            ['meta', {property: 'og:description', content: description}],
            ['meta', {property: 'og:url', content: canonicalUrl}],
            ['meta', {property: 'og:locale', content: def ? def[4] : 'en_US'}],
            ['meta', {name: 'twitter:card', content: 'summary_large_image'}],
            ['meta', {name: 'twitter:title', content: title}],
            ['meta', {name: 'twitter:description', content: description}],
            ['meta', {name: 'description', content: description}],
        ]
    },
    locales,
    themeConfig: {
        logo: {src: '/ayiyoyoyo.svg', alt: 'ayiyoyoyo'},
        search: {
            provider: 'local',
            options: {
                locales: searchLocales,
            },
        },
    },
})
