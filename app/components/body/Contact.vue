<template>
    <section id="contact" class="bg-slate-800 px-8 py-14 sm:px-10 lg:px-12">
        <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div class="max-w-xl">
                <h2 class="mb-4 text-4xl font-bold text-white sm:text-5xl">Me 
                    <span class="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Contacter</span>
                </h2>
            </div>
            <div class="flex w-full flex-col gap-3 sm:w-auto sm:min-w-80">
                <UButton to="mailto:mewen.rai09@gmail.com" size="xl" class="justify-start bg-blue-500 text-white border-blue-500 border-2 hover:bg-transparent hover:text-blue-500">
                    <MailIcon size="xl" class="justify-start" />
                    <span>mewen.rai09@gmail.com</span>
                </UButton>
                <UButton to="https://www.linkedin.com/in/mewen-rai-369385230/" target="_blank" size="xl" class="justify-start bg-slate-900 border-2 border-slate-900 text-white hover:bg-transparent">
                    <LinkedinIcon class="text-xl" />
                    <span>Me retrouver sur LinkedIn</span>
                </UButton>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import LinkedinIcon from '~/components/svg/LinkedinIcon.vue'
import MailIcon from '../svg/MailIcon.vue';
</script>