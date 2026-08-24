<template>
    <section id="experiences" class="bg-slate-950 px-8 py-14 sm:px-10 lg:px-12">
        <div class="mx-auto max-w-6xl">
            <div class="mb-10 max-w-2xl">
                <h2 class="mb-4 text-4xl font-bold text-white sm:text-5xl">Mes 
                    <span class="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">expériences</span>
                </h2>
                <p class="text-lg leading-relaxed text-slate-400">Mes expériences professionnelles m'ont permis de développer mes compétences et d'acquérir une solide connaissance dans le développement web.</p>
            </div>
            <div class="grid gap-6 lg:grid-cols-2">
                <ElementExperience v-for="(experience,index) in experiences" :key="experience.id" :experience="experience" :index="index" />
            </div>
        </div>
    </section>
</template>
<script setup lang="ts">
type Experience={
    id:number
    company:string
    role:string
    period:string
    description:string
    skills:string[]
}
const experiences:Experience[]=[
    {
        id:1,
        company:"Wemaj'in",
        role:'Développeur Web et Web Mobile',
        period:'2022 - 2024',
        description:"Création de sites web pour différents clients à partir des maquettes réalisées par le graphiste. Ces sites étaient développés à l'aide du CMS conçu par Wemaj'in, auquel j'ai également contribué en participant à son amélioration.",
        skills:['PHP','MySQL',"Smarty",'CMS','HTML','CSS']
    },
    {
        id:2,
        company:'Charitouch',
        role:'Développeur fullstack',
        period:'2024 - 2026',
        description:"Développement d'un back-office permettant de gérer des bornes de dons destinées aux associations. Pour faciliter les échanges avec ces dernières, création des scripts de scrapping pour collecter les coordonnées sur différents sites.",
        skills:['Django REST','Nuxt','VueJS','Python','JavaScript',"Python Selenium"]
    }
]
</script>