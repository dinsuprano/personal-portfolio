<script>
export default {
	props: ['contacts'],
};
</script>

<template>
	<div class="w-full md:w-1/2">
		<div class="text-left max-w-xl px-6">
			<h2
				class="font-mono text-2xl font-bold text-primary-dark dark:text-primary-light mt-12 mb-8"
			>
				> contact_details
			</h2>
			<ul class="font-sans">
				<li class="flex" v-for="contact in contacts" :key="contact.id">
					<i
						:data-feather="contact.icon"
						class="w-5 text-gray-500 dark:text-gray-400 mr-4"
					></i>
					<a
						href="#"
						class="text-lg mb-4 text-gray-700 dark:text-gray-300 transition-colors duration-300"
						:class="
							contact.icon === 'mail' || contact.icon === 'phone'
								? 'hover:underline hover:text-black dark:hover:text-white cursor-pointer'
								: ''
						"
						aria-label="Website and Phone"
					>
						{{ contact.name }}
					</a>
				</li>
			</ul>
		</div>
	</div>
</template>

<style lang="scss" scoped></style>
