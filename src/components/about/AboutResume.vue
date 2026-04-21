<template>
    <div class="py-12 sm:py-16">
        <!-- Section title -->
        <div class="mb-12 border-b border-gray-200 dark:border-gray-800 pb-4">
            <h2 class="font-mono text-2xl font-bold text-primary-dark dark:text-primary-light mb-2">
                > experience_and_education
            </h2>
            <p class="font-sans text-sm text-gray-600 dark:text-gray-400">
                My professional journey and educational background
            </p>
        </div>

        <!-- Timeline grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <!-- Experience Column -->
            <div class="space-y-8">
                <div class="flex items-center gap-3 mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-500 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <h3 class="font-sans text-xl font-bold text-primary-dark dark:text-primary-light">
                        Experience
                    </h3>
                </div>

                <div class="relative pl-8 space-y-8">
                    <!-- Vertical timeline line -->
                    <div class="absolute left-[5px] top-2 bottom-2 w-px bg-gray-200 dark:bg-gray-800"></div>

                    <div
                        v-for="item in experience"
                        :key="item.id"
                        class="relative"
                    >
                        <!-- Timeline dot -->
                        <div class="absolute -left-8 top-2 w-3 h-3 rounded-full bg-gray-400 dark:bg-gray-600 ring-4 ring-white dark:ring-black border border-gray-200 dark:border-gray-800"></div>

                        <!-- Content card -->
                        <div class="group block relative bg-white dark:bg-black rounded-md transition-colors duration-300 border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-500 p-5 sm:p-6">
                            <div class="mb-3">
                                <span class="inline-block px-3 py-1 text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full">
                                    {{ item.period }}
                                </span>
                            </div>
                            <h4 class="font-sans text-lg font-semibold text-blue-600 dark:text-blue-400 mb-1">
                                {{ item.role }}
                            </h4>
                            <p class="font-sans text-sm font-medium text-gray-900 dark:text-gray-100 mb-3">
                                {{ item.company }}
                            </p>
                            <p class="font-sans text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-justify">
                                {{ item.description }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Education Column -->
            <div class="space-y-8">
                <div class="flex items-center gap-3 mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-500 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                    </svg>
                    <h3 class="font-sans text-xl font-bold text-primary-dark dark:text-primary-light">
                        Education
                    </h3>
                </div>

                <div class="relative pl-8 space-y-8">
                    <!-- Vertical timeline line -->
                    <div class="absolute left-[5px] top-2 bottom-2 w-px bg-gray-200 dark:bg-gray-800"></div>

                    <div
                        v-for="item in education"
                        :key="item.id"
                        class="relative"
                    >
                        <!-- Timeline dot -->
                        <div class="absolute -left-8 top-2 w-3 h-3 rounded-full bg-gray-400 dark:bg-gray-600 ring-4 ring-white dark:ring-black border border-gray-200 dark:border-gray-800"></div>

                        <!-- Content card -->
                        <div class="group block relative bg-white dark:bg-black rounded-md transition-colors duration-300 border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-500 p-5 sm:p-6">
                            <div class="mb-3">
                                <span class="inline-block px-3 py-1 text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full">
                                    {{ item.period }}
                                </span>
                            </div>
                            <h4 class="font-sans text-lg font-semibold text-blue-600 dark:text-blue-400 mb-1">
                                {{ item.degree }}
                            </h4>
                            <p class="font-sans text-sm font-medium text-gray-900 dark:text-gray-100 mb-3">
                                {{ item.institution }}
                            </p>
                            <p class="font-sans text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-justify">
                                {{ item.description }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'AboutResume',
    data() {
        return {
            experience: [
                {
                    id: 1,
                    period: '2025 - Present',
                    role: 'Freelance Software Developer (Contract for Service)',
                    company: 'TNB Labs Sdn Bhd',
                    description: 'Developed an SGP documentation management system for TNB Labs, implementing a modernized CRUD workflow using React, Laravel (Inertia.js), and MySQL',
                },
                {
                    id: 2,
                    period: '2023 - 2024',
                    role: 'Web Developer Intern',
                    company: 'Rania Resources Sdn Bhd',
                    description: 'Developed a new submodule for the system, utilizing Livewire and Laravel for both frontend and backend development',
                },
                // {
                //     id: 3,
                //     period: '2018 - 2020',
                //     role: 'Frontend Developer',
                //     company: 'Startup Labs',
                //     description: 'Built responsive web interfaces and improved user experience.',
                // },
            ],
            education: [
                {
                    id: 1,
                    period: '2021 - 2024',
                    degree: 'Bachelor of Computer Science (Software Technology)',
                    institution: 'Universiti Kebangsaan Malaysia',
                    description: 'Focused on software engineering principles, web development, and database systems. Completed coursework in algorithms, data structures, object-oriented programming, and agile methodologies. Gained hands-on experience through team-based projects and practical assignments.',
                },
                {
                    id: 2,
                    period: '2018 - 2020',
                    degree: 'Diploma in Computer Science',
                    institution: 'Kolej Profesional Mara Beranang',
                    description: 'Learned foundational computer science concepts and programming skills.',
                },
                // {
                //     id: 3,
                //     period: '2019',
                //     degree: 'AWS Certified Solutions Architect',
                //     institution: 'Amazon Web Services',
                //     description: 'Cloud infrastructure and deployment certification.',
                // },
            ],
        };
    },
};
</script>

<style scoped>
/* Custom scrollbar for timeline if needed */
.space-y-8::-webkit-scrollbar {
    width: 4px;
}

.space-y-8::-webkit-scrollbar-track {
    @apply bg-gray-200 dark:bg-gray-700;
}

.space-y-8::-webkit-scrollbar-thumb {
    @apply bg-gray-400 dark:bg-gray-500 rounded-full;
}
.tabs {
    display: flex;
    gap: 1rem;
}
button {
    padding: 0.5rem 1rem;
    border: none;
    background-color: #e2e8f0;
    cursor: pointer;
}
button.active-tab {
    background-color: #d8a54e;
    color: white;
}
.tab-content {
    margin-top: 1rem;
}
</style>