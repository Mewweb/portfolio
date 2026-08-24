<template>
    <article class="grid items-center gap-8 lg:grid-cols-2 rounded-lg border-2 border-slate-700/80 bg-slate-950/80 w-full p-6 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-cyan-950/30" :class="{'lg:[&>div:first-child]:order-2': index % 2 === 1}">
        <div class="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-xl shadow-blue-950/20">
            <img :src="processus.imageProcessus" :alt="processus.imageAltProcessus" class="aspect-[4/3] w-full object-cover" />
        </div>
        <div>
            <p class="mb-3 text-xl font-bold font-semibold text-blue-400 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-300 inline-block">0{{index + 1}}</p>
            <h3 class="mb-4 text-2xl font-bold text-white sm:text-3xl">{{processus.titleProcessus}}</h3>
            <p class="text-base leading-relaxed text-slate-300">{{processus.descriptionProcessus}}</p>
        </div>
    </article>
</template>
<script setup>
const {processus,index} = defineProps(["processus","index"]);
</script>