<template>
    <UFooter class="border-t border-slate-800 bg-slate-900 px-8 py-14 sm:px-10 lg:px-12">
        <template #left>
            <div>
                <NuxtLink to="/" class="text-2xl font-bold tracking-tight text-white">
                    Mewen
                    <span class="uppercase text-cyan-400">Rai</span>
                </NuxtLink>
                <p class="mt-2 text-md text-slate-500">Portfolio développeur web</p>
            </div>
        </template>
        <UFooterColumns :columns="columns" :ui="{label:'text-md',link:'text-white transition duration-300 hover:opacity-50'}" class="text-white" />
        <template #right>
            <div class="flex justify-end w-full md:items-center gap-1">
                <UButton to="https://www.linkedin.com/in/mewen-rai-369385230/" target="_blank" color="neutral" variant="ghost" aria-label="LinkedIn">
                    <LinkedinIcon class="text-xl" />
                </UButton>
                <UButton to="https://github.com/Mewweb" target="_blank" color="neutral" variant="ghost" aria-label="GitHub">
                    <GithubIcon class="text-xl" />
                </UButton>
            </div>
        </template>
    </UFooter>
</template>
<script setup lang="ts">
import projects from '../../../content/project.json'
import GithubIcon from '~/components/svg/GithubIcon.vue'
import LinkedinIcon from '~/components/svg/LinkedinIcon.vue'
const columns=[
    {
        label:'Pages',
        children:[
            { label:'Accueil',to:'/'},
            { label:'Mes formations',to:'/#formations'},
            { label:'Mes expériences',to:'/#experiences'},
            { label:'Mes projets',to:'/#projects'},
            {label:'Contact',to:'/#contact'}
        ]
    },
    {
        label:'Projets',
        children:projects.map((project)=>({
            label:project.title,
            to:`/project/${project.id}`
        }))
    }
]
</script>