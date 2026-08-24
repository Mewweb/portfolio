<template>
    <section id="formations" class="bg-slate-900 px-8 py-14 sm:px-10 lg:px-12">
        <div class="mx-auto max-w-6xl">
            <div class="mb-10 max-w-2xl">
                <h2 class="mb-4 text-4xl font-bold text-white sm:text-5xl">Mes <span class="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">formations</span></h2>
                <p class="text-lg leading-relaxed text-slate-400">Les formations qui ont construit mes compétences et ma façon de concevoir des applications web.</p>
            </div>
            <div class="relative space-y-10 sm:space-y-12">
                <UTimeline :items="formations" color="primary" class="w-full md:w-[75%] md:m-auto">
                    <template #title="{item}">
                        <ElementFormation :item="item" />
                    </template>
                    <template #description="{item}">
                        <p class="hidden">{{item.description}}</p>
                    </template>
                </UTimeline>
            </div>
        </div>
    </section>
</template>
<script setup lang="ts">
const formations=[
    {
        id:1,
        period:'2024 - 2026',
        type:'Diplôme obtenu',
        title:"Concepteur Développeur d'Application en alternance",
        certificate:"Titre RNCP 37873 de niveau 6 (BAC +3)",
        school:'2I Academy',
        description:"Apprentissage des différentes étapes de conception d'une application web, de la modélisation au déploiement, ainsi que de l'utilisation d'API REST",
        skills:['API REST' ,'Java','Spring Boot','Spring Security', 'Symfony','C#','.NET','JWT','React','VueJS','Angular','CI/CD','Diagramme UML','Modèle MCD/MLD','Docker']
    },
    {
        id:2,
        period:'2022 - 2024',
        type:'Diplôme obtenu',
        title:'Développement Web et Web Mobile en alternance',
        certificate:"Titre RNCP 37674 de niveau 5 (BAC +2)",
        school:'2I Academy',
        description:"Approfondissement des langages étudiés lors de ma première formation et découverte de nouvelles technologies. J'ai également pu mettre ces compétences en pratique lors de mon alternance chez Wemaj'in",
        skills:['HTML','CSS','JavaScript','PHP','MySQL','Wordpress','React','VueJS','Angular','Maquettage UX/UI Design', 'Symfony', 'Optimisation','SEO', 'Responsive']
    },
    {
        id:3,
        period:'2020 - 2022',
        type:'Diplôme obtenu',
        title:'Développeur Web et Web Mobile',
        certificate:'Certification',
        school:'Eden School',
        description:"Cette formation m'a permis d'acquérir les fondamentaux du développement web front-end et back-end, ainsi que les bonnes pratiques nécessaires à la création de sites web",
        skills:['HTML','CSS','JavaScript','PHP','MySQL','Wordpress','Méthodologie Scrum', 'Maquettage UX/UI Design','Modèle MCD/MLD','Github','Ajax','MVC', 'Optimisation','SEO', 'Responsive']
    }
]
</script>
