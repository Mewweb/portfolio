<template>
    <UHeader title="Mewen RAI">
        <UNavigationMenu :items="items" :ui="{link:'text-white'}" />
        <template #right>
            <UButton to="https://www.linkedin.com/in/mewen-rai-369385230/" target="_blank" rel="noopener noreferrer" color="neutral" variant="ghost" aria-label="LinkedIn">
                <LinkedinIcon class="text-xl" />
            </UButton>
            <UButton to="https://github.com/Mewweb" target="_blank" rel="noopener noreferrer" color="neutral" variant="ghost" aria-label="GitHub">
                <GithubIcon class="text-xl" />
            </UButton>
        </template>
        <template #body>
            <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" :ui="{link:'text-white'}" />
        </template>
    </UHeader>
</template>
<script setup lang="ts">
import type {NavigationMenuItem} from '@nuxt/ui';
import LinkedinIcon from "~/components/svg/LinkedinIcon.vue"
import GithubIcon from '~/components/svg/GithubIcon.vue';
const items = ref<NavigationMenuItem[]>([
        {
            label:'Accueil',
            to:"/",
            active:false
        },
        {
            label:"Mes formations",
            to:"/#formations",
            active:false
        },
        {
            label:"Mes expériences",
            to:"/#experiences",
            active:false
        },
        {
            "label":"Mes projets",
            to:'/#projects',
            active:false
        },
        {
            "label":"Contact",
            to:"/#contact",
            active:false
        }
    ]);
</script>