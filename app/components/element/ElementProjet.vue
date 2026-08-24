<template>
    <article class="group w-full my-4 rounded-lg sm:w-45/100 lg:w-30/100 m-auto border-2 border-slate-700/80 bg-slate-900/80 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-cyan-950/30">
        <div class="relative bg-slate-900 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 h-full flex flex-col">
            <NuxtLink :to="'project/' + item.id" class="mb-auto">
                <div class="relative h-48 bg-gradient-to-br from-slate-800 to-slate-700 overflow-hidden">
                    <img :src="item.image" :alt="item.title" class="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
                </div>
                <div class="p-6 flex flex-col flex-grow">
                    <h3 class="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition duration-300">{{item.title}}</h3>
                    <p class="text-slate-400 text-sm mb-4 flex-grow">{{item.description}}</p>
                    <div class="flex flex-wrap gap-2 mb-4">
                        <span v-for="index in 3" :key="'project' + index" class="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full">{{item.technologies[index - 1]}}</span>
                    </div>
                </div>
            </NuxtLink>
            <div class="flex gap-4 p-4 border-t justify-between flex-wrap border-slate-700">
                <NuxtLink :to="'project/' + item.id" class="text-center px-4 py-2 bg-blue-500 border-2 border-blue-500 text-white w-full hover:bg-transparent hover:text-blue-500 font-semibold rounded transition duration-300 text-sm">En savoir plus</NuxtLink>
                <NuxtLink v-for="(github, index) in item.github" :to="github.link" :key="'github' + index" target="_blank" :class="item.github.length > 1 ? 'w-45/100' : 'w-full'" class="text-center px-4 py-2 border-2 hover:bg-white hover:text-black font-semibold rounded transition duration-300 text-sm">{{github.title}}</NuxtLink>
                <NuxtLink v-if="item.demo" :to="item.demo" class="text-center px-4 py-2 border-2 w-full hover:bg-white hover:text-black font-semibold rounded transition duration-300 text-sm">Voir la démo</NuxtLink>
                <p v-if="item.github == undefined && !item.demo" class="text-center">En cours de développement</p>
            </div>
        </div>
    </article>
</template>
<script setup>
const {item} = defineProps(["item"]);
</script>