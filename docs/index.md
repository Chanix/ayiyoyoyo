<!--suppress NpmUsedModulesInstalled -->
<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vitepress';

function targetForLanguage(raw) {
  const lang = (raw || 'en').toLowerCase().replace('_', '-');
  if (lang.startsWith('zh')) {
    if (/(hant|-tw|-hk|-mo)/.test(lang)) return '/zh-hant/';
    return '/zh/';
  }
  for (const code of ['ja', 'ko', 'de', 'fr', 'ru', 'en']) {
    if (lang.startsWith(code)) return `/${code}/`;
  }
  return '/en/';
}

onMounted(() => {
  const router = useRouter();
  const candidates = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || 'en'];
  const target = targetForLanguage(candidates[0]);
  router.go(target);
});
</script>
