<!--suppress NpmUsedModulesInstalled -->
<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vitepress';

onMounted(() => {
  const router = useRouter();
  const lang = (navigator.language || 'en').toLowerCase();
  const short = lang.split('-')[0];
  // English site comes later; keep root pointing to the Chinese homepage for now
  const target = '/zh/';
  router.go(target);
});
</script>