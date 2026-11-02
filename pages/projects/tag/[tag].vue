<script setup lang="ts">
const route = useRoute()
const tagFilter = computed(() => String(route.params.tag))

useHead({ title: () => `Projects with ${tagFilter.value}` })

const { data: tagData } = await useAsyncData(
  () => `tag:${tagFilter.value}`,
  () => queryCollection('content').path(`/tags/${tagFilter.value}`).first(),
)
const { data: projects } = await useAsyncData(
  () => `tag-projects:${tagFilter.value}`,
  async () => {
    const allProjects = await queryCollection('content')
      .where('path', 'LIKE', '/projects/%')
      .order('stem', 'ASC')
      .all()
    return allProjects.filter(project => project.meta?.tags?.includes(tagFilter.value))
  },
)
</script>

<template>
  <div>
    <h1 class="text-center text-2xl md:text-3xl font-bold tracking-wider">
      Projects with tag
    </h1>
    <div class="mt-2 flex justify-center">
      <Tag :tag="tagFilter" :data="tagData" />
    </div>
    <div v-if="tagData" class="mt-8 flex justify-center">
      <ContentRenderer
        :value="tagData"
        :class="`p-4 rounded-lg shadow bg-white text-center prose prose-sm md:prose-base prose-p:font-medium`" />
    </div>
    <div v-if="projects?.length" class="grid md:grid-cols-3 gap-4 mt-8 md:mt-16 justify-between">
      <ProjectItem v-for="project in projects" :key="project.path" :project="project" />
    </div>
    <template v-else>
      <p class="mt-12 text-lg text-center">No projects found.</p>
      <div class="mt-4 flex justify-center">
        <NuxtLink
          to="/projects"
          :class="`rounded border border-purple-900 bg-transparent px-4 py-1 md:text-lg font-semibold text-purple-900 uppercase transition hover:bg-purple-900 hover:border-transparent hover:text-white`">
          Browse all projects
        </NuxtLink>
      </div>
    </template>
  </div>
</template>
