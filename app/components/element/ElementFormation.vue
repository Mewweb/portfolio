<template>
    <article class="relative  sm:pl-10 sm:flex sm:items-center sm:gap-8 sm:pl-0">
            <div class="rounded-lg border-2 border-slate-700/80 bg-slate-950/80 w-full p-6 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-cyan-950/30">
                <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <span class="rounded-full bg-blue-500/15 px-3 py-1 text-sm font-medium text-blue-300">{{item.period}}</span>
                    <span class="text-sm text-slate-500">{{item.type}}</span>
                </div>
                <p class="mb-1 font-medium text-slate-200 font-bold">{{ item.certificate }}</p>
                <h3 class="mb-2 text-xl font-bold text-white">{{item.title}}</h3>
                <p class="mb-4 font-medium text-cyan-400">{{item.school}}</p>
                <p class="text-sm leading-relaxed text-slate-400">{{item.description}}</p>
                <div class="mt-5 flex flex-wrap gap-2" aria-label="Compétences acquises">
                    <span v-for="skill in item.skills" :key="skill" class="rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-200">
                        {{skill}}
                    </span>
                </div>
            </div>
    </article>
</template>
<script setup lang="ts">
const {item} = defineProps(['item']);
</script>