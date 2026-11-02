<script setup lang="ts">
const props = defineProps<{ limit?: number }>()
const { data: list } = await useAsyncData('education-list', () =>
  queryCollection('content')
    .where('path', 'LIKE', '/cv/education/%')
    .order('stem', 'DESC')
    .limit(props.limit ?? 100)
    .all(),
)
</script>

<template>
  <Timeline>
    <TimelineItem v-for="item in list" :key="item.path" :data="item" />
  </Timeline>
</template>
