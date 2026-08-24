<template>
    <section id="projects" class="min-h-screen bg-slate-850 px-8 py-14 sm:px-10 lg:px-12">
        <div class="max-w-6xl mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-5xl sm:text-6xl font-bold text-white mb-4">Mes 
                    <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Projets</span>
                </h2>
                <p class="text-xl text-slate-400 max-w-2xl mx-auto">Découvrez une sélection de mes projets les plus récents et les plus intéressants</p>
            </div>
            <div class="flex justify-between flex-wrap">
                <ElementProjet v-for="project in projects" :key="'project' + project.id" :item="project" />
            </div>
        </div>
    </section>
</template>
<script setup lang="ts">
import projects from "../../../content/project.json"
</script>
