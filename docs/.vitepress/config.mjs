import {defineConfig} from 'vitepress'
// import { withMermaid } from 'vitepress-plugin-mermaid'

const SITE_URL = 'https://ayiyoyoyo.pages.dev'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: 'ayiyoyoyo',
    description: 'ayiyoyoyo 是本地小应用基座：把网页和 AI 小工具变成能读文件、跑 Python、连 SQLite，可安装可升级的桌面小应用。',

    // vite: {
    //     server: {
    //         host: '0.0.0.0',
    //     },
    //     css: {
    //         preprocessorOptions: {
    //             scss: {
    //                 api: 'modern-compiler',
    //             },
    //         },
    //     },
    //     plugins: [],
    // },

    sitemap: {
        hostname: SITE_URL,
    },

    head: [
        ['link', {rel: 'icon', href: '/ayiyoyoyo.svg'}],


        // Open Graph
        // ['meta', { property: 'og:type', content: 'website' }],
        // ['meta', { property: 'og:site_name', content: 'ayiyoyoyo' }],
        // ['meta', { property: 'og:url', content: SITE_URL }],
        // [
        //     'meta',
        //     {
        //         property: 'og:image',
        //         content: 'https://ayiyoyoyo.pages.dev/app.webp',
        //     },
        // ],
        // ['meta', { property: 'og:image:width', content: '1200' }],
        // ['meta', { property: 'og:image:height', content: '630' }],
        // // Twitter Card
        // ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
        // ['meta', { name: 'twitter:site', content: '@1024xiaoshen' }],
        // ['meta', { name: 'twitter:creator', content: '@1024xiaoshen' }],
        // [
        //     'meta',
        //     {
        //         name: 'twitter:image',
        //         content: 'https://ayiyoyoyo.pages.dev/app.webp',
        //     },
        // ],


        // Additional SEO
        ['meta', {name: 'author', content: 'Chanix@github'}],
        [
            'meta',
            {
                name: 'robots',
                content: 'index, follow, max-image-preview:large',
            },
        ],
        ['meta', {name: 'googlebot', content: 'index, follow'}],
        // JSON-LD Structured Data
        // 注入一段 JSON-LD 脚本，这是 Google 推荐的结构化数据格式。搜索引擎读它来理解“这个页面描述的是什么”。
        // 这里的 @type: SoftwareApplication 表示它是一个软件应用，并提供了：
        // name：应用名
        // url：官网地址
        // description：描述
        // applicationCategory：应用分类（DeveloperApplication）
        // operatingSystem：支持的平台
        // offers：价格信息（免费）
        //
        // author / publisher：作者和发布方
        //
        // 效果：Google 搜索结果里，你的站点可能显示为带星级、价格等信息的“富摘要”（rich snippet），比普通结果更醒目。
        [
            'script',
            {type: 'application/ld+json'},
            JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'SoftwareApplication',
                name: 'ayiyoyoyo',
                url: SITE_URL,
                description:
                    'ayiyoyoyo 是本地小应用基座：把网页和 AI 小工具变成能读文件、跑 Python、连 SQLite，可安装可升级的桌面小应用。',
                applicationCategory: 'DeveloperApplication',
                operatingSystem: 'Windows, macOS, Linux',
                offers: {
                    '@type': 'Offer',
                    price: '0',
                    priceCurrency: 'USD',
                },
                author: {
                    '@type': 'Person',
                    name: 'Chanix',
                    url: 'https://github.com/chanix',
                },
                publisher: {
                    '@type': 'Organization',
                    name: 'ayiyoyoyo',
                    logo: {
                        '@type': 'ImageObject',
                        url: 'https://ayiyoyoyo.pages.dev/ayiyoyoyo.svg',
                    },
                },
            }),
        ],
        // 自定义脚本
        // ['script', { src: '/ppweb.js', type: 'module' }],
    ],
    transformPageData(pageData) {
        const isZh = pageData.relativePath.startsWith('zh/')
        const canonicalUrl = `${SITE_URL}/${pageData.relativePath}`
            .replace(/index\.md$/, '')
            .replace(/\.md$/, '.html')
        const title =
            pageData.frontmatter.title || 'ayiyoyoyo — 本地小应用基座'
        const description =
            pageData.frontmatter.description ||
            'ayiyoyoyo 是本地小应用基座：把网页和 AI 小工具变成能读文件、跑 Python、连 SQLite，可安装可升级的桌面小应用。'
        pageData.frontmatter.head = [
            ...(pageData.frontmatter.head || []),
            ['link', {rel: 'canonical', href: canonicalUrl}],
            ['meta', {property: 'og:title', content: title}],
            ['meta', {property: 'og:description', content: description}],
            ['meta', {property: 'og:url', content: canonicalUrl}],
            [
                'meta',
                {property: 'og:locale', content: isZh ? 'zh_CN' : 'en_US'},
            ],
            ['meta', {name: 'twitter:title', content: title}],
            ['meta', {name: 'twitter:description', content: description}],
            ['meta', {name: 'description', content: description}],
        ]
    },

    locales: {
        // root: {
        //     label: 'English', lang: 'en', link: '/en/',
        //     themeConfig: {
        //         langMenuLabel: 'lang',
        //         returnToTopLabel: 'top',
        //         sidebarMenuLabel: 'Menu',
        //         darkModeSwitchLabel: 'Theme',
        //         lightModeSwitchTitle: 'Switch to light theme',
        //         darkModeSwitchTitle: 'Switch to dark theme',
        //         skipToContentLabel: '跳转到内容',
        //
        //         nav: [
        //             {text: 'home', link: '/en/'},
        //         ],
        //
        //         docFooter: {
        //             prev: 'Previous',
        //             next: 'Next'
        //         },
        //
        //         footer: {
        //             message: 'Released under the MIT License.',
        //             copyright: `Copyright © 2025-${new Date().getFullYear()}, ayiyoyoyo, Chanix@GitHub`
        //         },
        //
        //         outline: {
        //             label: 'nav'
        //         },
        //
        //         lastUpdated: {
        //             text: 'last-modified',
        //             formatOptions: {
        //                 dateStyle: 'short',
        //                 timeStyle: 'medium'
        //             }
        //         },
        //
        //         sidebar: [
        //             {
        //                 text: 'ayiyoyoyo 简介',
        //                 collapsed: false,
        //                 items: [
        //                     {text: 'What is ayiyoyoyo', link: '/zh/what-is-ayiyoyoyo'},
        //                     {text: 'What is ayiyoyoyo222', link: '/zh/what-is-ayiyoyoyo'},
        //                     {text: 'What is ayiyoyoyo333', link: '/zh/what-is-ayiyoyoyo'},
        //                 ],
        //             },
        //         ],
        //
        //         socialLinks: [
        //             {icon: 'github', link: 'https://Chanix.github.io/'}
        //         ]
        //     },
        // },
        zh: {
            label: '简体中文', lang: 'zh-Hans', link: '/zh/',
            themeConfig: {
                langMenuLabel: '多语言',
                returnToTopLabel: '回到顶部',
                sidebarMenuLabel: '菜单',
                darkModeSwitchLabel: '主题',
                lightModeSwitchTitle: '切换到浅色模式',
                darkModeSwitchTitle: '切换到深色模式',
                skipToContentLabel: '跳转到内容',

                nav: [
                    {text: '首页', link: '/zh/'},
                    {text: '下载', link: '/zh/download'},
                    {text: '文档', link: '/zh/getting-started'},
                    {text: '小应用', link: '/zh/what-is-appchip'},
                ],

                docFooter: {
                    prev: '上一页',
                    next: '下一页'
                },

                footer: {
                    message: '基于 MIT 许可发布',
                    copyright: `版权所有 © 2025-${new Date().getFullYear()}, ayiyoyoyo, Chanix@GitHub`
                },

                outline: {
                    label: '本页导航'
                },

                lastUpdated: {
                    text: '最后更新于',
                    formatOptions: {
                        dateStyle: 'short',
                        timeStyle: 'medium'
                    }
                },

                sidebar: [
                    {
                        text: '新手上路',
                        collapsed: false,
                        items: [
                            {text: 'ayiyoyoyo 简介', link: '/zh/what-is-ayiyoyoyo'},
                            {text: '快速开始', link: '/zh/getting-started'},
                            {text: '下载', link: '/zh/download'},
                            {text: '选型与对比', link: '/zh/compare'},
                            {text: 'AI 创建通道（开发中）', link: '/zh/ai-create'},
                            {text: '命令行参数', link: '/zh/cli-args'},
                            {text: '文件与目录', link: '/zh/dirs-and-files'},
                        ],
                    },
                    {
                        text: '小应用开发',
                        collapsed: false,
                        items: [
                            {text: '小应用简介', link: '/zh/what-is-appchip'},
                            {text: '运行模式', link: '/zh/run-modes'},
                            {text: '开发流程', link: '/zh/workflow'},
                            {text: '调试方法', link: '/zh/debugging'},
                            {text: '打包分发', link: '/zh/packaging'},
                            {text: '发布与升级', link: '/zh/appchip-update'},
                            {text: '进阶使用', link: '/zh/advanced'},
                            {text: '常见问题', link: '/zh/faq'},
                        ],
                    },
                    // {
                    //     text: '小应用示例',
                    //     collapsed: false,
                    //     items: [
                    //         {text: '数据分隔', link: '/zh/what-is-appchip'},
                    //     ],
                    // },
                    {
                        text: 'JS 扩展与 API',
                        collapsed: false,
                        items: [
                            {text: '扩展对象概述', link: '/zh/jsapi'},
                            {
                                text: 'appchip&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;小应用管理',
                                link: '/zh/jsapi/JsapiAppchip'
                            },
                            {
                                text: 'autostart&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;开机自启',
                                link: '/zh/jsapi/JsapiAutostart'
                            },
                            {
                                text: 'clipboard&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;剪贴板',
                                link: '/zh/jsapi/JsapiClipboard'
                            },
                            {
                                text: 'dialog&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;对话框',
                                link: '/zh/jsapi/JsapiDialog'
                            },
                            {
                                text: 'download&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;下载',
                                link: '/zh/jsapi/JsapiDownload'
                            },
                            {
                                text: 'env&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;环境变量',
                                link: '/zh/jsapi/JsapiEnv'
                            },
                            {
                                text: 'fs&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;文件系统',
                                link: '/zh/jsapi/JsapiFs'
                            },
                            {
                                text: 'hotkey&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;全局热键',
                                link: '/zh/jsapi/JsapiHotkey'
                            },
                            {
                                text: 'Http&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;http',
                                link: '/zh/jsapi/JsapiHttp'
                            },
                            // {
                            //     text: 'lab&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;调试工具（仅 Kit）',
                            //     link: '/zh/jsapi/JsapiLab'
                            // },
                            {
                                text: 'mainwin&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;主窗口',
                                link: '/zh/jsapi/JsapiMainwin'
                            },
                            {
                                text: 'notification&nbsp;&nbsp;系统通知',
                                link: '/zh/jsapi/JsapiNotification'
                            },
                            {
                                text: 'process&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;进程管理',
                                link: '/zh/jsapi/JsapiProcess'
                            },
                            {
                                text: 'python&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Python 执行',
                                link: '/zh/jsapi/JsapiPython'
                            },
                            {
                                text: 'runtime&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;运行时环境',
                                link: '/zh/jsapi/JsapiRuntime'
                            },
                            {
                                text: 'shell&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Shell 交互',
                                link: '/zh/jsapi/JsapiShell'
                            },
                            {
                                text: 'storage&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;localStorage',
                                link: '/zh/jsapi/JsapiStorage'
                            },
                            {
                                text: 'sqlite3&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sqlite3 数据库',
                                link: '/zh/jsapi/JsapiSqlite3'
                            },
                            {
                                text: 'tray&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;系统托盘',
                                link: '/zh/jsapi/JsapiTray'
                            },
                        ],
                    },
                ],
                socialLinks: [
                    {icon: 'github', link: 'https://github.com/Chanix/ayiyoyoyo'}
                ]
            },
        }
    },
    themeConfig: {
        search: {
            provider: 'local',
            options: {
                locales: {
                    zh: {
                        translations: {
                            button: {
                                buttonText: '搜索文档',
                                buttonAriaLabel: '搜索文档',
                            },
                            modal: {
                                noResultsText: '无法找到相关结果',
                                resetButtonTitle: '清除查询条件',
                                footer: {
                                    selectText: '选择',
                                    navigateText: '切换',
                                },
                            },
                        },
                    },
                    en: {
                        translations: {
                            button: {
                                buttonText: 'Search',
                                buttonAriaLabel: 'Search',
                            },
                            modal: {
                                noResultsText: 'No results found',
                                resetButtonTitle: 'Reset',
                                footer: {
                                    selectText: 'Select',
                                    navigateText: 'Switch',
                                },
                            },
                        },
                    },
                },
            },
        },
        // 基础配置
        logo: {
            src: '/ayiyoyoyo.svg',
            alt: 'ayiyoyoyo',
        },
    },
});
