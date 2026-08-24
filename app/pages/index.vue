<template>
    <Hero />
    <Formations />
    <Experiences />
    <Projects />
</template>
<script setup lang="ts">
import Experiences from '~/components/section/Experiences.vue';
import Formations from '~/components/section/Formations.vue';
import Hero from '~/components/section/Hero.vue';
import Projects from '~/components/section/Projects.vue';
useSeoMeta({
    title:'Portfolio - Mewen RAI',
    ogTitle:"Portfolio - Mewen RAI",
    description:"Le portfolio de Mewen RAI, développeur web passionné par la création d'applications modernes et performantes, du front-end au back-end.",
    ogDescription:"Le portfolio de Mewen RAI, développeur web passionné par la création d'applications modernes et performantes, du front-end au back-end.",
    ogImage:'img/seo/index.webp',
    twitterCard:"summary_large_image"
})
</script>