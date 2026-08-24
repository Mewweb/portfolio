<template>
    <section id="home" class="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-8 py-14 sm:px-10 lg:px-12">
        <div class="max-w-6xl w-full">
            <div class="flex lg:flex-row lg:justify-between flex-wrap flex-col-reverse items-center">
                <div class="flex flex-col justify-center space-y-6">
                    <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4">Mewen <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 uppercase to-cyan-400">Rai</span></h1>
                    <p class="text-xl text-slate-300 leading-relaxed max-w-lg">Jeune développeur passionné spécialisé dans la création d'applications web modernes et performantes. J'aime transformer des idées en solutions élégantes avec les différentes technologies du web.</p>
                    <div class="flex flex-wrap gap-4 pt-4">
                        <NuxtLink to="#projects" class="px-8 py-3 bg-blue-500 border-2 border-blue-500 hover:text-blue-500 hover:bg-transparent text-white font-semibold rounded-lg transition duration-300 transform hover:scale-105">Voir mes projets</NuxtLink>
                        <NuxtLink to="#contact" class="px-8 py-3 border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white font-semibold rounded-lg transition duration-300">Me contacter</NuxtLink>
                    </div>
                </div>
                <div class="flex justify-center md:justify-end relative w-full max-w-sm mb-6">
                    <div class="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-3xl opacity-30"></div>
                    <img src="/img/mewen.webp" srcset="" alt="Une photo de Mewen RAI" class="relative w-full h-auto rounded-2xl shadow-2xl object-cover aspect-square" />
                </div>
            </div>
        </div>
    </section>
</template>
<script setup lang="ts">
useSeoMeta({
    title:"Mewen RAI - Portfolio",
    ogTitle:"Mewen RAI - Portfolio",
    description:"Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    ogDescription:"Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    ogImage:"/img/seo/logo-se.webp",
    twitterCard:"summary_large_image"
})
</script>
