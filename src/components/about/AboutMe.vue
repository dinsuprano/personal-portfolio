<script>
export default {
	setup() {
		return {
			bios: [
				{
					id: 1,
					bio:
						'A skilled software developer with a strong academic background in Software Technology. I hold a Bachelor of Computer Science with Honours from Universiti Kebangsaan Malaysia, where I studied core subjects such as Object-Oriented Programming, Advanced Databases, Operating Systems, Networking, Web Development, and Discrete Mathematics.',
				},
				{
					id:2,
					bio:
					'My expertise lies in web development, specializing in technologies like Laravel, Livewire, React, Vue, PostgreSQL and MySQL, alongside proficiency in programming languages such as JavaScript, Java, Python, and C. With a solid foundation in database management and system optimization, I am passionate about developing efficient and scalable applications while continuously exploring new advancements in technology.'
				}
			
			],
		};
	},
};
</script>

<template>
	<!-- <div class="block sm:flex sm:gap-10 mt-10 sm:mt-20">

		<div class="w-full sm:w-1/4 mb-7 sm:mb-0">
			<img
				src="@/assets/images/profile.jpeg"
				class="h-48 w-48 rounded-full"
				alt=""
			/>
		</div>


		<div class="w-full sm:w-3/4 text-left">
			<p
				v-for="bio in bios"
				:key="bio.id"
				class="font-general-regular mb-4 text-ternary-dark dark:text-ternary-light text-lg text-justify"
			>
				{{ bio.bio }}
			</p>
		</div>
	</div> -->
	

	<div class="divide-y divide-gray-200 dark:divide-gray-800">
        <div class="space-y-2 pt-6 pb-4 md:space-y-5">
          <h1 class="font-mono text-2xl font-bold mb-2 text-primary-dark dark:text-primary-light">
            > about_me
          </h1>
        </div>
        <div class="items-start space-y-2 xl:grid xl:grid-cols-3 xl:gap-x-8 xl:space-y-0">
          <div class="flex flex-col items-center space-x-2 pt-8">
			<img
				src="@/assets/images/profile.png"
				class="h-48 w-48 rounded-full grayscale hover:grayscale-0 transition-all duration-500 shadow-md"
				alt=""
			/>
          </div>
          <div class="prose dark:prose-invert max-w-none pt-8 pb-8 xl:col-span-2">
            <p
				v-for="bio in bios"
				:key="bio.id"
				class="font-sans mb-4 text-gray-700 dark:text-gray-300 text-lg leading-relaxed text-justify"
			>
				{{ bio.bio }}
			</p>
          </div>
        </div>
      </div>
</template>
