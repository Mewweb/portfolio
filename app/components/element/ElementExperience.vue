<template>
    <article class="group flex h-full flex-col rounded-lg border-2 border-slate-700/80 bg-slate-900/80 p-6 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-cyan-950/30">
        <div class="mb-6 flex items-start justify-between gap-4">
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/15 text-lg font-bold text-blue-300">
                {{"0" + (index + 1)}}</div>
            <span class="rounded-full bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-300">{{experience.period}}</span>
        </div>
        <p class="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">{{experience.company}}</p>
        <h3 class="mb-4 text-xl font-bold text-white group-hover:text-cyan-300">{{experience.role}}</h3>
        <p class="mb-6 flex-grow text-sm leading-relaxed text-slate-400">{{experience.description}}</p>
        <div class="border-t border-slate-700 pt-5">
            <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Compétences acquises</p>
            <div class="flex flex-wrap gap-2">
                <span v-for="skill in experience.skills" :key="skill" class="rounded-full bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-300">{{skill}}</span>
            </div>
        </div>
    </article>
</template>
<script setup>
const {experience,index} = defineProps(["experience","index"]);
</script>