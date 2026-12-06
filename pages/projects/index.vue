<script setup lang="ts">
useHead({ title: 'Projects' })

const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('content')
    .where('path', 'LIKE', '/projects/%')
    .order('stem', 'ASC')
    .all(),
)

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'recent', label: 'Most recent' },
] as const

type SortOrder = (typeof SORT_OPTIONS)[number]['value']

const sort = ref<SortOrder>('default')

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

// Frontmatter dates are free-form month/year strings such as "May 2019".
// Returns a comparable month index, or -1 when the value can't be parsed.
const parseMonthYear = (value?: string) => {
  if (!value) return -1
  const match = value.trim().match(/^([a-z]+)\s+(\d{4})$/i)
  if (!match) return -1
  const month = MONTHS.indexOf(match[1].slice(0, 3).toLowerCase())
  if (month === -1) return -1
  return Number(match[2]) * 12 + month
}

const sortedProjects = computed(() => {
  const list = [...(projects.value ?? [])]
  if (sort.value !== 'recent') return list

  const score = (project: any) => {
    const end = parseMonthYear(project.meta?.dateEnd)
    const start = parseMonthYear(project.meta?.dateStart)
    return { end: end === -1 ? start : end, start }
  }

  return list.sort((a, b) => {
    const aScore = score(a)
    const bScore = score(b)
    return bScore.end - aScore.end || bScore.start - aScore.start
  })
})
</script>

<template>
  <div>
    <h1 class="text-center text-2xl md:text-3xl font-bold tracking-wider">
      Projects
    </h1>
    <AllTags />
    <div class="mt-8 md:mt-12 flex items-center justify-end gap-2">
      <label for="project-sort" class="text-xs md:text-sm font-semibold uppercase tracking-wider text-slate-700">
        Sort by
      </label>
      <select
        id="project-sort"
        v-model="sort"
        :class="`
          cursor-pointer rounded border border-purple-900 bg-white px-2 py-1
          text-xs md:text-sm font-semibold text-purple-900 transition
          focus:outline-none focus:ring-2 focus:ring-purple-900 focus:ring-offset-1
        `">
        <option v-for="option in SORT_OPTIONS" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </div>
    <div class="grid md:grid-cols-3 gap-4 mt-4 md:mt-8 justify-between">
      <ProjectItem
        v-for="project in sortedProjects"
        :key="project.path"
        :project="project" />
    </div>
  </div>
</template>
