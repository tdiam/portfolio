<script setup lang="ts">
useHead({ title: 'Projects' })

const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('content')
    .where('path', 'LIKE', '/projects/%')
    .order('stem', 'ASC')
    .all(),
)
</script>

<template>
  <div>
    <h1 class="text-center text-2xl md:text-3xl font-bold tracking-wider">
      Projects
    </h1>
    <AllTags />
    <div class="grid md:grid-cols-3 gap-4 mt-8 md:mt-16 justify-between">
      <ProjectItem
        v-for="project in projects"
        :key="project.path"
        :project="project" />
    </div>
  </div>
</template>
