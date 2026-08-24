<template>
    <main v-if="project" class="min-h-screen bg-slate-950">
        <IntroductionProjet :title="project.title" :description="project.description" :image="project.image" :alt="project.imageAlt" :demo="project.demo" :github="project.github" :technologies="project.technologies" />
        <DescriptionProjet :objectiveDescription="project.objectiveDescription" />
        <ProcessusProjet :processus="project.processus" />
    </main>
    <main v-else class="flex min-h-screen items-center justify-center bg-slate-950 px-8 text-center">
        <div>
            <h1 class="mb-4 text-3xl font-bold text-white">Projet introuvable</h1>
            <NuxtLink to="/#projects" class="font-semibold text-cyan-400 hover:text-cyan-300">Retour aux projets</NuxtLink>
        </div>
    </main>
</template>
<script setup>
import projects from "../../../content/project.json"
import IntroductionProjet from "~/components/section/IntroductionProjet.vue";
import DescriptionProjet from "~/components/section/DescriptionProjet.vue";
import ProcessusProjet from "~/components/section/ProcessusProjet.vue";
const route = useRoute();
const project = projects.find((project) => project.id === Number(route.params.id))
useSeoMeta({
    title:()=> project ? `${project.title} - Mewen RAI` : 'Projet introuvable - Mewen RAI',
    ogTitle:()=> project ? `${project.title} - Mewen RAI` : 'Projet introuvable - Mewen RAI',
    description:()=> project?.description ?? 'Projet introuvable.',
    ogDescription:()=> project?.description ?? 'Projet introuvable.',
    ogImage:()=> project?.image ?? '/img/mewen.webp',
    twitterCard:'summary_large_image'
})
</script>