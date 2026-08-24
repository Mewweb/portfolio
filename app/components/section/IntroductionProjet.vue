<template>
    <section class="relative overflow-hidden bg-slate-950 px-8 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-24">
        <div class="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-slate-950" aria-hidden="true"></div>
        <div class="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
                <NuxtLink to="/" class="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300">
                    <span aria-hidden="true">←</span>
                    Retour aux projets
                </NuxtLink>
                <p class="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">Projet personnel</p>
                <h1 class="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">{{title}}</h1>
                <p class="max-w-2xl text-lg leading-relaxed text-slate-300">{{description}}</p>
                <div class="mt-8 flex flex-wrap gap-2">
                    <span v-for="technology in technologies" :key="technology" class="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-300">{{technology}}</span>
                </div>
                <div class="mt-10 flex flex-wrap gap-4">
                    <NuxtLink v-if="demo" :to="demo" target="_blank" class="rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-600">Voir le projet</NuxtLink>
                    <NuxtLink v-if="github" :to="githubLink.link" target="_blank" v-for="(githubLink,index) in github" :key="index + 'githubIntroduction'" class="rounded-lg border border-blue-400 px-6 py-3 font-semibold text-blue-300 transition hover:bg-blue-400 hover:text-white">{{githubLink.title}}</NuxtLink>
                    <p v-if="!demo && !github" class="max-w-2xl text-lg leading-relaxed text-slate-300">En cours de développement</p>
                </div>
            </div>
            <div class="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl shadow-blue-950/30">
                <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" aria-hidden="true"></div>
                <img :src="image" :alt="alt" class="aspect-[4/3] w-full object-cover" />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const {title,description,image,alt,demo,github,technologies} = defineProps(["title","description","image","alt","demo","github","technologies"]);
</script>
