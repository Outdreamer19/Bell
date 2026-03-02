<script setup>
import MainLayout from "@/Layouts/MainLayout.vue";
import { Head, Link } from "@inertiajs/vue3";
import Tab from '@/Components/Tab.vue'

const tabs = [
    { label: 'My Projects', name: 'tab1' },
    { label: 'My Experience', name: 'tab2' },
    { label: 'Upcoming', name: 'tab3' }
]

defineProps({
    canLogin: {
        type: Boolean,
    },
    canRegister: {
        type: Boolean,
    },
    laravelVersion: {
        type: String,
        required: true,
    },
    phpVersion: {
        type: String,
        required: true,
    },
});

</script>

<script>
"use strict";


</script>


<template>

    <Head title="Welcome" />
    <MainLayout>

        <div class="relative mt-32 flex-none overflow-hidden px-6 lg:inset-0 lg:z-40 lg:flex lg:flex-col lg:px-0">

            <div class="pb-16 pt-20 sm:pb-20 sm:pt-32 lg:py-10">
                <div class="relative">
                    <svg viewBox="0 0 881 211" fill="white" aria-hidden="true"
                        class="absolute w-[55.0625rem] origin-top-right rotate-[30deg] overflow-visible opacity-70 -right-44 top-14">
                        <defs>
                            <filter id=":R1cpuja:">
                                <feGaussianBlur in="SourceGraphic" stdDeviation=".5"></feGaussianBlur>
                            </filter>
                        </defs>
                        <path stroke="white" stroke-opacity="0.2" stroke-dasharray="1" stroke-dashoffset="1"
                            pathLength="1" fill="transparent" d="M 247,103L261,86L307,104L357,36" class="invisible"
                            style="
                                    stroke-dashoffset: 0;
                                    visibility: visible;
                                "></path>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="247" cy="103" r="1" style="
                                        transform-origin: 15.4375rem
                                            6.4375rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="261" cy="86" r="1" style="
                                        transform-origin: 16.3125rem
                                            5.375rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="307" cy="104" r="1" style="
                                        transform-origin: 19.1875rem 6.5rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="357" cy="36" r="1" style="
                                        transform-origin: 22.3125rem 2.25rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <path stroke="white" stroke-opacity="0.2" stroke-dasharray="1" stroke-dashoffset="1"
                            pathLength="1" fill="transparent" d="M 586,120L516,100L491,62L440,107L477,180L516,100"
                            class="invisible" style="
                                    stroke-dashoffset: 0;
                                    visibility: visible;
                                    fill: rgba(255, 255, 255, 0.02);
                                "></path>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="586" cy="120" r="1" style="
                                        transform-origin: 36.625rem 7.5rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="516" cy="100" r="1" style="
                                        transform-origin: 32.25rem 6.25rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="491" cy="62" r="1" style="
                                        transform-origin: 30.6875rem
                                            3.875rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="440" cy="107" r="1" style="
                                        transform-origin: 27.5rem 6.6875rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="477" cy="180" r="1" style="
                                        transform-origin: 29.8125rem
                                            11.25rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <path stroke="white" stroke-opacity="0.2" stroke-dasharray="1" stroke-dashoffset="1"
                            pathLength="1" fill="transparent" d="M 733,100L803,120L879,113L823,164L803,120"
                            class="invisible" style="
                                    stroke-dashoffset: 0;
                                    visibility: visible;
                                    fill: rgba(255, 255, 255, 0.02);
                                "></path>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="733" cy="100" r="1" style="
                                        transform-origin: 45.8125rem 6.25rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="803" cy="120" r="1" style="
                                        transform-origin: 50.1875rem 7.5rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="879" cy="113" r="1" style="
                                        transform-origin: 54.9375rem
                                            7.0625rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="823" cy="164" r="1" style="
                                        transform-origin: 51.4375rem
                                            10.25rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="4" cy="4" r="1" style="
                                        transform-origin: 0.25rem 0.25rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="4" cy="44" r="1" style="
                                        transform-origin: 0.25rem 2.75rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="36" cy="22" r="1" style="
                                        transform-origin: 2.25rem 1.375rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="50" cy="146" r="1" style="
                                        transform-origin: 3.125rem 9.125rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="64" cy="43" r="1" style="
                                        transform-origin: 4rem 2.6875rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="76" cy="30" r="1" style="
                                        transform-origin: 4.75rem 1.875rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="101" cy="116" r="1" style="
                                        transform-origin: 6.3125rem 7.25rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="140" cy="36" r="1" style="
                                        transform-origin: 8.75rem 2.25rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="149" cy="134" r="1" style="
                                        transform-origin: 9.3125rem 8.375rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="162" cy="74" r="1" style="
                                        transform-origin: 10.125rem 4.625rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="171" cy="96" r="1" style="
                                        transform-origin: 10.6875rem 6rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="210" cy="56" r="1" style="
                                        transform-origin: 13.125rem 3.5rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="235" cy="90" r="1" style="
                                        transform-origin: 14.6875rem
                                            5.625rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="275" cy="82" r="1" style="
                                        transform-origin: 17.1875rem
                                            5.125rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="306" cy="6" r="1" style="
                                        transform-origin: 19.125rem 0.375rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="307" cy="64" r="1" style="
                                        transform-origin: 19.1875rem 4rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="380" cy="68" r="1" style="
                                        transform-origin: 23.75rem 4.25rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="380" cy="108" r="1" style="
                                        transform-origin: 23.75rem 6.75rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="391" cy="148" r="1" style="
                                        transform-origin: 24.4375rem 9.25rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="405" cy="18" r="1" style="
                                        transform-origin: 25.3125rem
                                            1.125rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="412" cy="86" r="1" style="
                                        transform-origin: 25.75rem 5.375rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="426" cy="210" r="1" style="
                                        transform-origin: 26.625rem
                                            13.125rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="427" cy="56" r="1" style="
                                        transform-origin: 26.6875rem 3.5rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="538" cy="138" r="1" style="
                                        transform-origin: 33.625rem 8.625rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="563" cy="88" r="1" style="
                                        transform-origin: 35.1875rem 5.5rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="611" cy="154" r="1" style="
                                        transform-origin: 38.1875rem
                                            9.625rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="637" cy="150" r="1" style="
                                        transform-origin: 39.8125rem
                                            9.375rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="651" cy="146" r="1" style="
                                        transform-origin: 40.6875rem
                                            9.125rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="682" cy="70" r="1" style="
                                        transform-origin: 42.625rem 4.375rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="683" cy="128" r="1" style="
                                        transform-origin: 42.6875rem 8rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="781" cy="82" r="1" style="
                                        transform-origin: 48.8125rem
                                            5.125rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="785" cy="158" r="1" style="
                                        transform-origin: 49.0625rem
                                            9.875rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="832" cy="146" r="1" style="
                                        transform-origin: 52rem 9.125rem;
                                        opacity: 0.2;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    " filter="url(#:R1cpuja:)"></circle>
                        </g>
                        <g class="opacity-0" style="opacity: 1">
                            <circle cx="852" cy="89" r="1" style="
                                        transform-origin: 53.25rem 5.5625rem;
                                        opacity: 1;
                                        transform: scale(
                                            var(--motion-scale)
                                        );
                                    "></circle>
                        </g>
                    </svg>

                </div>

            </div>

            <div class="mx-auto" style="max-width: 1100px;">
                <div class="mx-auto max-w-sm lg:mx-0 lg:flex lg:max-w-full lg:items-center">
                    <div class="flex justify-center">
                        <div class="profile-avatar pr-6">
                            <div class="lg:block">
                                <div class="relative flex flex-col items-center"><a
                                        class="relative flex items-start max-w-[fit-content] mb-2 bg-deep-black/10 p-2"
                                        href="/@shanebell"
                                        style="width: 112px; height: 112px; padding: 2px; border-radius: 30px;"><!----><img
                                            loading="lazy" class="relative text-deep-black/10 mb-4 lg:mb-0 p-1"
                                            src="//www.gravatar.com/avatar/bdd3353de03e8d8c2b9b4892aa5a3634?s=100&amp;d=https%3A%2F%2Flaracasts.nyc3.digitaloceanspaces.com%2Fmembers%2Favatars%2Fdefault%2F89.png"
                                            alt="shanebell's avatar" width="112" height="112"
                                            style="max-width: none; border-radius: 24px;"></a>
                                    <div class="flex justify-between gap-x-1"><!----><!----><a
                                            class="btn btn-base btn-secondary px-4"
                                            href="/settings/account/profile"><!----><!----><!----><!----><span
                                                class="flex-center h-full flex-shrink-0 text-wrap leading-none"> Edit
                                            </span></a></div>
                                </div>
                            </div>
                        </div>
                        <div class="lg:mr-6">
                            <div class="mb-8">
                                <div class="flex w-full flex-col items-start text-white">
                                    <div class="flex">
                                        <h1 class="text-xl tracking-normal hover:text-red-600 lg:mr-4">shanebell</h1>
                                        <div class="hidden leading-none xl:flex xl:items-center xl:justify-center">
                                            <!---->
                                        </div>
                                    </div><!---->
                                    <p class="text-xs tracking-normal"> Member Since 2 years ago</p><!---->
                                    <div class="mt-4 flex items-center gap-x-3">
                                        <div><button class="btn btn-base btn-secondary">Follow Me</button></div><!---->
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="lg:ml-auto">
                        <div
                            class="mb-4 mt-6 flex justify-between space-x-4 overflow-auto lg:ml-auto lg:mt-0 lg:justify-end">
                            <div class="panel relative transition-colors duration-300 bg-slate-800 rounded-xl experience-level-card group flex-shrink-0 p-2 text-center border border-transparent hover:border-blue/30 hover:text-blue-400 py-2 px-2"
                                data-tooltip-template="experience-explanation-template">
                                <div class="mb-2 flex items-center w-28 justify-center" style="height: 102px;"><img
                                        class="-mb-2 inline-block mix-blend-luminosity group-hover:mix-blend-normal"
                                        src="/img/badge/laravel.png" alt="Experience Points"></div><strong
                                    class="mb-2 block text-2xl font-bold">1,100</strong>
                                <div class="text-sm leading-tight">Total <br>Experience</div>
                            </div>
                            <div id="experience-explanation-template" class="hidden">
                                <div class="w-64 px-2">
                                    <p class="mb-3 border-b border-card-500 pb-2 italic"><strong
                                            class="text-blue-400">3,900</strong> experience to go until the next level!
                                    </p>
                                    <p class="mb-2"><strong> In case you were wondering, you earn Laracasts experience
                                            when you: </strong></p>
                                    <ul class="pl-4" style="list-style: disc;">
                                        <li> Complete a lesson <span class="font-bold text-blue-400">— 100pts</span>
                                        </li>
                                        <li> Create a forum thread <span class="font-bold text-blue-400"> — 100pts
                                            </span></li>
                                        <li> Reply to a thread <span class="font-bold text-blue-400">— 100pts</span>
                                        </li>
                                        <li> Leave a reply that is liked <span class="font-bold text-blue-400">—
                                                100pts</span></li>
                                        <li> Receive a "Best Reply" <span class="font-bold text-blue-400">—
                                                1000pts</span></li>
                                    </ul>
                                </div>
                            </div>
                            <div
                                class="panel relative transition-colors duration-300 bg-slate-800 rounded-xl experience-level-card group flex-shrink-0 cursor-pointer p-2 text-center border border-transparent hover:border-blue/30 hover:text-blue-400 py-2 px-2">
                                <div class="mb-2 flex items-center justify-center" style="height: 102px;"><img
                                        class="-mb-2 inline-block w-28 mix-blend-luminosity group-hover:mix-blend-normal"
                                        src="/img/badge/vue1.png" alt="Experience Points"></div><strong
                                    class="mb-2 block text-2xl font-bold">11</strong>
                                <div class="text-sm leading-tight">Lessons <br>Completed</div>
                            </div>
                            <div
                                class="panel relative transition-colors bg-slate-800 duration-300 hover:outline-2 hover:outline-white rounded-xl  group flex-shrink-0 p-2 text-center border border-transparent hover:border-blue/30 hover:text-blue-400 py-2 px-2">
                                <div class="mb-2 flex items-center justify-center" style="height: 102px;"><img
                                        class="-mb-2 inline-block w-32 mix-blend-luminosity group-hover:mix-blend-normal"
                                        src="/img/icon/inertia.png" alt="Experience Points"></div><strong
                                    class="mb-2 block text-xl  font-bold">0</strong>
                                <div class="text-sm leading-tight">Best Reply <br>Awards</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="mx-auto mt-2 max-w-md text-center">
                    <blockquote class="profile-bio relative inline-block text-sm text-grey-600">This is your optional
                        bio. Right now, only you can see it. You can edit it by clicking the EDIT button underneath your
                        avatar and it will display here for all to see.</blockquote>
                </div>

                <div class="mx-auto mb-3 mt-8 grid grid-flow-col justify-start gap-x-4 gap-y-5 px-[30px] overflow-auto md:mt-10"
                    style="grid-template-rows: repeat(3, 1fr); grid-auto-columns: 225px;">
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/alpine-js" style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/alpine-logo.svg?v=4" alt="alpine-logo.svg topic icon"
                                        class="h-full" loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">AlpineJS</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        9 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 140 Videos </div>
                                </div>
                            </div>
                        </a></div>
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/inertia" style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/inertia-logo.svg?v=4" alt="inertia-logo.svg topic icon"
                                        class="h-full" loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">Inertia</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        4 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 48 Videos </div>
                                </div>
                            </div>
                        </a></div>
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/laravel" style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/filament-logo.svg?v=4" alt="laravel-logo.svg topic icon"
                                        class="h-full" loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">Laravel</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        77 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 1034 Videos </div>
                                </div>
                            </div>
                        </a></div>
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/laravel-livewire"
                            style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/laravel.svg?v=4" alt="laravel-logo.svg topic icon" class="h-full"
                                        loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">Laravel Livewire</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        11 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 241 Videos </div>
                                </div>
                            </div>
                        </a></div>
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/nuxt" style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/phpunit-logo.svg?v=4" alt="nuxtjs-logo.svg topic icon"
                                        class="h-full" loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">Nuxt</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        1 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 11 Videos </div>
                                </div>
                            </div>
                        </a></div>
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/react" style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/react-logo.svg?v=4" alt="react-logo.svg topic icon"
                                        class="h-full" loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">React</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        3 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 56 Videos </div>
                                </div>
                            </div>
                        </a></div>
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/statamic" style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/css-logo.svg?v=4" alt="statamic-logo.svg topic icon"
                                        class="h-full" loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">Statamic</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        1 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 22 Videos </div>
                                </div>
                            </div>
                        </a></div>
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/svelte" style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/aws-logo.svg?v=4" alt="svelte-logo.svg topic icon" class="h-full"
                                        loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">Svelte</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        1 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 13 Videos </div>
                                </div>
                            </div>
                        </a></div>
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/symfony" style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/sql-logo.svg?v=4" alt="symphony-logo.svg topic icon"
                                        class="h-full" loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">Symfony</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        1 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 4 Videos </div>
                                </div>
                            </div>
                        </a></div>
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/tailwind" style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/tailwind-logo.svg?v=4" alt="tailwind-logo.svg topic icon"
                                        class="h-full" loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">Tailwind CSS</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        7 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 117 Videos </div>
                                </div>
                            </div>
                        </a></div>
                    <div class="topic-card flex flex-1 justify-center text-center md:max-w-[225px]"><a
                            class="panel relative bg-slate-800 transition-colors duration-300 hoverable flex h-full w-full flex-shrink-0 cursor-pointer flex-col justify-between rounded-2xl px-3 py-1"
                            href="https://laracasts.com/topics/vue" style="height: 84px; min-width: 192px;">
                            <div class="flex flex-1 items-center">
                                <div class="mr-4 flex flex-shrink-0 justify-center"><img width="50" height="50"
                                        src="/img/icon/vue-logo.svg?v=4" alt="vue-logo.svg topic icon" class="h-full"
                                        loading="lazy"></div>
                                <div class="w-full lg:w-auto flex justify-between md:block">
                                    <h2 class="text-left text-base font-semibold leading-tight">Vue</h2>
                                    <div
                                        class="hidden text-left md:block text-sm md:text-3xs text-white md:text-card-200">
                                        12 Series <span class="relative inline-block px-1 text-xs" style="top: 1px;"> •
                                        </span> 196 Videos </div>
                                </div>
                            </div>
                        </a></div>
                </div>


                <div class="mt-32">
                    <Tab :tabs="tabs">
                        <template #tab1>
                            <div>
                                <h2>My Projects</h2>
                                <div class="flex justify-between gap-x-4">
                                    <a class="panel relative transition-colors duration-300 hoverable py-4 rounded-xl group flex h-[95px] w-full items-center px-8"
                                        title="Take the Time to Explore" href="/series/lukes-larabits/episodes/29">
                                        <div class="flex flex-1 justify-between gap-x-4">
                                            <div class="flex items-center">
                                                <div class="mr-5 flex flex-shrink-0"><img class="h-[70px] w-[70px]"
                                                        src="https://ik.imagekit.io/laracasts/series/thumbnails/png/lukes-larabits.png?v=4&amp;tr=w-140,q-50"
                                                        alt="Luke's Larabits thumbnail"></div>
                                                <div>
                                                    <h2
                                                        class="line-clamp-2 text-base font-medium leading-tight md:text-xl lg:mr-5 lg:line-clamp-1">
                                                        Take the Time to Explore</h2><!---->
                                                    <div class="mt-1 text-xs hidden lg:block">
                                                        <p class="clamp two-lines pr-10 text-grey-700">The tools we use
                                                            are often a black box - we know they work, but how or why is
                                                            anybody's guess! For example, how on earth does Herd provide
                                                            <code>dump</code> and <code>dd</code> functions outside of
                                                            Laravel? With a little exploration, we can figure it out! We
                                                            might even learn a thing or two about PHP we didn't know
                                                            before. Grab your map and compass, it's time to explore.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="ml-4 flex flex-1 items-center justify-end gap-4 text-xs">
                                                <!----><!---->
                                                <div class="hidden md:block"><a
                                                        class="btn btn-base is-small border-inherit text-2xs hover:border-transparent hover:text-white text-frameworks hover:bg-frameworks px-5 py-2 uppercase"
                                                        href="https://laracasts.com/browse/frameworks"
                                                        style="width: 120px;">Frameworks</a></div>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </template>
                        <template #tab2>
                            <div>
                                
                                <div class="flex py-6 justify-between gap-x-4">
                                    <a class="panel relative transition-colors duration-300 bg-slate-800 py-4 rounded-xl group flex h-[95px] w-full items-center px-8"
                                        title="Take the Time to Explore" href="/series/lukes-larabits/episodes/29">
                                        <div class="flex flex-1 justify-between gap-x-4">
                                            <div class="flex items-center">
                                                <div class="mr-5 flex flex-shrink-0"><img class="h-[70px] w-[70px]"
                                                        src="https://ik.imagekit.io/laracasts/series/thumbnails/png/lukes-larabits.png?v=4&amp;tr=w-140,q-50"
                                                        alt="Luke's Larabits thumbnail"></div>
                                                <div>
                                                    <h2
                                                        class="line-clamp-2 text-base font-medium leading-tight md:text-xl lg:mr-5 lg:line-clamp-1">
                                                        Take the Time to Explore</h2><!---->
                                                    <div class="mt-1 text-xs hidden lg:block">
                                                        <p class="clamp two-lines pr-10 text-grey-700">The tools we use
                                                            are often a black box - we know they work, but how or why is
                                                            anybody's guess! For example, how on earth does Herd provide
                                                            <code>dump</code> and <code>dd</code> functions outside of
                                                            Laravel? With a little exploration, we can figure it out! We
                                                            might even learn a thing or two about PHP we didn't know
                                                            before. Grab your map and compass, it's time to explore.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="ml-4 flex flex-1 items-center justify-end gap-4 text-xs">
                                                <!----><!---->
                                                <div class="hidden md:block"><a
                                                        class="btn btn-base is-small border-inherit text-2xs hover:border-transparent hover:text-white text-frameworks hover:bg-frameworks px-5 py-2 uppercase"
                                                        href="https://laracasts.com/browse/frameworks"
                                                        style="width: 120px;">Frameworks</a></div>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                                </div>
                        </template>
                        <template #tab3>
                            <div>
                                <h2>Tab 3 Content</h2>
                                <p>This is the content of the third tab.</p>
                            </div>
                        </template>
                    </Tab>
                </div>

            </div>

        </div>
        <section id="topics-main" class="px-0 pb-15 mt-32 xl:p-[30px]">
            <div class="containe">
                <h1 class="mb-8 text-center text-3xl leading-none text-white"> Exploring <span
                        class="text-blue-400">//Svelte</span></h1>
                <div
                    class="cards block xl:w-auto justify-center lg:justify-center hide-scrollbar overflow-auto p-[30px] xl:px-0 gap-6">
                    <div class="group flex flex-shrink-0 flex-grow-0 w-full md:ax-w-[443px]  xl:hidden"><a
                            class="panel relative transition-colors duration-300 hoverable py-4 rounded-xl flex-1 overflow-hidden text-center h-[300px] px-6 xl:h-[377px] 2xl:h-[447px]"
                            href="/series/svelte-crash-course">
                            <header class="flex flex-col items-center justify-center text-center md:h-[150px]">
                                <h2
                                    class="inherits-color mb-3 inline-flex items-center text-balance font-semibold leading-tight mt-4 text-4xl md:line-clamp-2 md:text-3xl xl:mx-4">
                                    Svelte Crash Course</h2>
                                <div class="flex text-grey-600 text-sm"><a
                                        class="relative flex items-start max-w-[fit-content] mr-2" href="/@drehimself"
                                        style="width: 22px; height: 22px; padding: 2px;"><!----><img loading="lazy"
                                            class="relative"
                                            src="https://laracasts.s3.amazonaws.com/avatars/andre-madarang.jpg"
                                            alt="drehimself's avatar" width="22" height="22"
                                            style="border-radius: 100%;"></a>
                                    with Andre Madarang</div>
                            </header><img loading="lazy"
                                class="lazy bottom-0 left-0 right-0 mt-3 w-full translate-y-[55%] scale-[200%] group-hover:scale-[205%]"
                                src="https://ik.imagekit.io/laracasts/series/thumbnails/png//svelte-crash-course.png?tr=w-490"
                                alt="Svelte Crash Course thumbnail"
                                style="width: 245px; transition: transform 0.3s ease-in-out;"><!---->
                        </a></div>
                    <div
                        class="panel relative transition-colors duration-300 hoverable rounded-xl group overflow-hidden p-8 duration-500 md:px-10 md:py-[38px] hidden xl:block xl:col-span-full xl:col-start-1 h-full">
                        <div class="h-full md:grid md:grid-flow-col md:grid-cols-12 md:gap-12">
                            <div
                                class="body relative flex items-center gap-16 md:col-span-full lg:items-stretch xl:col-span-9">
                                <div class="relative hidden max-w-[250px] flex-shrink-0 md:block 2xl:max-w-xs"><a
                                        class="relative rounded-2xl" href="/series/svelte-crash-course">
                                        <figure class="w-full text-center"><img loading="lazy" class="rounded-2xl"
                                                src="https://ik.imagekit.io/laracasts/instructors/2071.jpeg?tr=w-670,q-60"
                                                alt="Photo of Andre Madarang">
                                            <figcaption class="mt-3 font-medium text-grey-600"><a
                                                    class="hover:underline" n=""
                                                    href="/browse/instructors/drehimself">Presented By Andre
                                                    Madarang</a>
                                            </figcaption>
                                        </figure>
                                    </a></div>
                                <div
                                    class="flex h-full w-full max-w-[400px] flex-shrink-0 flex-col xl:max-w-[500px] 2xl:max-w-[550px] xl:pr-10">
                                    <div class="mb-4 flex-1 text-center md:text-left">
                                        <div class="mb-6 flex flex-col items-center md:items-start"><!---->
                                            <h2 class="text-2xl font-semibold leading-tight lg:text-3xl"><a
                                                    class="inherits-color link text-balance"
                                                    href="/series/svelte-crash-course">Svelte Crash Course</a></h2>
                                        </div>
                                        <div
                                            class="content hide-scrollbar clamp mb-2 overflow-hidden leading-loose text-white md:mb-8 xl:mr-0 line-clamp-6">
                                            Svelte is a modern JavaScript framework that's similar to React or Vue, but
                                            takes a
                                            different approach when it comes to constructing your application. Svelte is
                                            actually a compiler that takes the code you write and compiles it down to
                                            vanilla
                                            JavaScript. This results in highly optimized, performant code with extremely
                                            small
                                            bundle sizes. In this series, we'll review all of Svelte's features,
                                            including
                                            things like reactive state, components, templating, lifecycle hooks,
                                            binding,
                                            transitions and more.</div>
                                    </div>
                                    <div class="mt-6 h-full w-full md:mt-0 md:h-auto">
                                        <div class="mx-auto flex max-w-[420px] flex-col gap-4 md:mx-0 md:flex-row">
                                            <div class="md:flex-1"><a class="btn btn-base btn-primary has-icon"
                                                    href="/series/svelte-crash-course/episodes/1"><svg width="15"
                                                        height="15" viewBox="0 0 15 15" class="mr-2">
                                                        <g fill="none" fill-rule="evenodd">
                                                            <path d="M-1-1h18v18H-1z"></path>
                                                            <path class="fill-current"
                                                                d="M6 10.875L10.5 7.5 6 4.125v6.75zM7.5 0C3.36 0 0 3.36 0 7.5 0 11.64 3.36 15 7.5 15c4.14 0 7.5-3.36 7.5-7.5C15 3.36 11.64 0 7.5 0zm0 13.5c-3.307 0-6-2.693-6-6s2.693-6 6-6 6 2.693 6 6-2.693 6-6 6z">
                                                            </path>
                                                        </g>
                                                    </svg><!----><!----><!----><span
                                                        class="flex-center h-full flex-shrink-0 text-wrap leading-none">Play
                                                        Series</span></a></div>
                                            <div class="md:flex-1"><button
                                                    class="btn btn-base btn-secondary has-icon flex-1 w-full"><!----><svg
                                                        width="9" viewBox="0 0 8 10"
                                                        class="fill-current mr-[10px] inline-block flex-shrink-0 relative">
                                                        <path fill-rule="nonzero"
                                                            d="M7.092 0H.941C.44 0 0 .389 0 .849v8.583c0 .154.045.282.119.381a.469.469 0 0 0 .38.187c.143 0 .295-.06.435-.173l2.753-2.204a.54.54 0 0 1 .334-.108.54.54 0 0 1 .334.108l2.743 2.203a.683.683 0 0 0 .425.174C7.765 10 8 9.824 8 9.432V.849C8 .389 7.593 0 7.092 0z">
                                                        </path>
                                                    </svg><!----><!----><span
                                                        class="flex-center h-full flex-shrink-0 text-wrap leading-none">Add
                                                        to
                                                        Watchlist</span></button></div>
                                        </div>
                                        <div
                                            class="mt-6 hidden w-[115%] gap-4 pl-1 text-[14px] font-medium text-grey-600 xl:flex 2xl:flex-wrap 2xl:justify-start">
                                            <div class="flex items-center"><svg width="12" viewBox="0 0 9 12"
                                                    class="mr-2">
                                                    <g fill="none" fill-rule="evenodd">
                                                        <g class="fill-current">
                                                            <g>
                                                                <g>
                                                                    <g>
                                                                        <path
                                                                            d="M2.858 5.15v4.415c0 .197-.11.371-.273.436-.231.092-.51.14-.808.14-.855 0-1.775-.396-1.775-1.266v-5.65c-.02-.389.1-1.074.676-1.445C.945 1.607 2.348.589 3.052.074c.125-.092.286-.098.417-.018.132.081.214.237.214.406v.669c0 .255-.183.462-.41.462-.175 0-.325-.125-.383-.302-.636.462-1.574 1.14-1.806 1.29-.21.136-.255.385-.264.52 0 .151.029.27.081.335.145.18.63.068 1.157-.29C2.566 2.802 5.067.92 5.092.902c.126-.095.287-.104.42-.023.133.08.216.237.216.408v.052c0 .155-.068.299-.182.385 0 0-1.736 1.31-1.89 1.42-.589.428-.798.953-.798 2.005zM9 2.92v5.998c0 .158-.072.306-.191.39 0 0-2.385 2.092-2.869 2.425-.254.175-.578.267-.936.267-.85 0-1.73-.52-1.73-1.389V4.878l.001-.006c.008-.338.078-.82.635-1.285.334-.278 2.321-1.809 2.406-1.873.125-.097.288-.107.421-.027.134.08.218.237.218.408v.67c0 .254-.183.461-.409.461-.169 0-.314-.115-.376-.28-.635.49-1.566 1.212-1.775 1.385-.263.22-.298.365-.303.551.001.138.034.243.101.313.209.216.77.125 1.324-.25.41-.278 2.176-1.819 2.822-2.389.124-.108.29-.128.431-.05.14.077.23.237.23.414zm-.818 2.059L6.137 6.77v.924l2.045-1.792v-.924z"
                                                                            transform="translate(-890.000000, -316.000000) translate(774.000000, 311.000000) translate(116.000000, 4.000000) translate(0.000000, 1.000000)">
                                                                        </path>
                                                                    </g>
                                                                </g>
                                                            </g>
                                                        </g>
                                                    </g>
                                                </svg><a class="link inherits-color no-transition font-medium"
                                                    href="/series/svelte-crash-course">13 Lessons </a></div>
                                            <div class="flex items-center"><svg width="13" viewBox="0 0 10 10"
                                                    class="mr-2">
                                                    <g fill="none" fill-rule="evenodd">
                                                        <g>
                                                            <g>
                                                                <g>
                                                                    <g>
                                                                        <path class="fill-current"
                                                                            d="M5 2C2.25 2 0 4.25 0 7s2.25 5 5 5 5-2.25 5-5-2.25-5-5-5zm2.282 6.923L4.615 7.318v-3.01h.77v2.608l2.307 1.355-.41.652z"
                                                                            transform="translate(-978.000000, -378.000000) translate(330.000000, 364.000000) translate(444.000000, 8.000000) translate(204.000000, 4.000000)">
                                                                        </path>
                                                                    </g>
                                                                </g>
                                                            </g>
                                                        </g>
                                                    </g>
                                                </svg><span class="font-medium">3h 4m</span></div>
                                            <div class="flex items-center"><!----><!---->
                                                <div class="flex items-center">
                                                    <div class="difficulty-meter mr-2 flex space-x-1 is-intermediate">
                                                        <span class="block rounded bg-grey-600"
                                                            style="width: 5px; height: 11px;"></span><span
                                                            class="block rounded bg-grey-600"
                                                            style="width: 5px; height: 11px;"></span><span
                                                            class="block rounded bg-grey-600/25"
                                                            style="width: 5px; height: 11px;"></span>
                                                    </div><span class="text-sm font-medium">Intermediate</span>
                                                </div>
                                            </div>
                                            <div class="flex items-center md:hidden xl:flex"><img loading="lazy"
                                                    class="mr-2 rounded-full"
                                                    src="https://laracasts.s3.amazonaws.com/avatars/andre-madarang.jpg"
                                                    alt="drehimself's avatar" width="20" height="20"><a
                                                    class="link font-medium text-blue-300"
                                                    href="/browse/instructors/drehimself">Andre Madarang</a></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="text-center"><img loading="lazy"
                                    class="thumbnail pointer-events-none absolute top-0 mb-8 mt-[-200px] hidden -translate-y-1/4 rounded-lg md:right-0 md:my-0 md:h-full xl:inline-block scale-125 duration-500 group-hover:scale-[126%] md:translate-x-2/3 md:translate-y-0 xl:translate-x-1/2"
                                    src="https://ik.imagekit.io/laracasts/series/thumbnails/png//svelte-crash-course.png?tr=w-890"
                                    alt="Svelte Crash Course" style="transition: transform 0.3s ease-in-out;"><!---->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </MainLayout>
</template>
