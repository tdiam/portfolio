<script setup lang="ts">
const props = defineProps<{ limit?: number }>()
const { data: list } = await useAsyncData('experience-list', () =>
  queryCollection('content')
    .where('path', 'LIKE', '/cv/experience/%')
    .order('stem', 'DESC')
    .limit(props.limit ?? 100)
    .all(),
)
</script>

<template>
  <Timeline>
    <TimelineItem v-for="item in list" :key="item.path" :data="item">
      <template #actions>
        <NuxtLink
          v-if="item.meta.tag"
          :to="`/projects/tag/${item.meta.tag}`"
          :class="`mt-3 inline-block rounded border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-700 uppercase transition hover:border-black hover:ring-1 hover:ring-black hover:ring-inset hover:text-black`">
          Browse projects
        </NuxtLink>
      </template>
    </TimelineItem>
  </Timeline>
</template>
