<script setup lang="ts">
withDefaults(defineProps<{ project: any, showDates?: boolean }>(), { showDates: true })
const TAG_LIMIT = 5
</script>

<template>
  <div class="flex flex-col rounded-lg shadow-lg bg-white">
    <NuxtLink :to="project.path">
      <nuxt-img
        v-if="project.meta.image"
        :src="project.meta.image"
        :alt="`Screenshot or cover image from ${project.title}`"
        loading="lazy"
        sizes="md:100vw 2xl:33vw"
        class="rounded-t-lg shadow-inner"
        width="747"
        height="420" />
    </NuxtLink>
    <div class="pt-3 pb-5 px-5 md:p-6">
      <ul class="flex flex-row flex-wrap">
        <li v-for="tag in (project.meta.tags || []).slice(0, TAG_LIMIT)" :key="tag" class="mr-1 mb-1 md:mr-2">
          <Tag :tag="tag" />
        </li>
      </ul>
      <h4 class="font-bold mt-3">
        <NuxtLink :to="project.path">{{ project.title }}</NuxtLink>
      </h4>
      <div class="mt-1 border-b border-slate-300" v-if="showDates && (project.meta.dateStart || project.meta.dateEnd)">
        <p class="text-sm text-slate-700 pb-3">
          {{ project.meta.dateStart }}&ndash;{{ project.meta.dateEnd }}
        </p>
      </div>
      <ContentRenderer
        :value="{ ...project, excerpt: project.meta.excerpt }"
        excerpt
        class="mt-3 max-sm:prose-sm" />
    </div>
  </div>
</template>
