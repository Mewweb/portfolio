<template>
    <section class="bg-slate-900 px-8 py-14 sm:px-10 lg:px-12">
        <div class="mx-auto max-w-6xl">
            <div class="mb-12 max-w-2xl">
                <h2 id="processus-title" class="text-3xl font-bold text-white sm:text-4xl">Le processus du projet</h2>
            </div>
            <div class="space-y-6 lg:space-y-12">
                <ElementProcessus :processus="project" :index="index" v-for="(project, index) in processus" :key="project.titleProcessus" />
            </div>
        </div>
    </section>
</template>
<script setup>
const {processus} = defineProps(["processus"]);
</script>