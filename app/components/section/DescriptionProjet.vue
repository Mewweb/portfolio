<template>
    <section class="bg-slate-800 px-8 py-16 sm:px-10 lg:px-12" aria-labelledby="description-title">
        <div class="mx-auto max-w-4xl text-center">
            <h2 id="description-title" class="mb-6 text-3xl font-bold text-white sm:text-4xl">Les besoins du projet</h2>
            <p class="mx-auto max-w-3xl text-lg leading-relaxed text-slate-300">{{objectiveDescription}}</p>
        </div>
    </section>
</template>
<script setup lang="ts">
defineProps<{
    objectiveDescription: string
}>()
</script>
