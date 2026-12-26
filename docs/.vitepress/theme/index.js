import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import HomeZh from './components/HomeZh.vue'
import './custom.css'

export default {
    extends: DefaultTheme,
    Layout,
    enhanceApp({ app }) {
        app.component('HomeZh', HomeZh)
    },
}
