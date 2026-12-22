<script setup>
defineProps({
	title: { type: String, default: '' },
	subtitle: { type: String, default: '' },
	maxWidth: { type: Number, default: 1200 },
	// Scroll the content area instead of the whole page
	scrollable: { type: Boolean, default: false },
})
</script>

<template>
	<div class="page">
		<div class="wrapper" :style="{ maxWidth: `${maxWidth}px` }">
			<header>
				<div class="heading">
					<slot name="back" />

					<div v-if="title" class="title">
						<h1>{{ title }}</h1>
						<slot name="title-extra" />
					</div>

					<p v-if="subtitle">{{ subtitle }}</p>
				</div>

				<div v-if="$slots.toolbar" class="toolbar">
					<slot name="toolbar" />
				</div>

				<div v-if="$slots.actions" class="actions">
					<slot name="actions" />
				</div>
			</header>

			<div class="content">
				<div v-if="$slots.sidebar" class="sidebar">
					<slot name="sidebar" />
				</div>

				<main :class="{ scrollable }">
					<slot />
				</main>
			</div>
		</div>
	</div>
</template>

<style scoped>
.page {
	min-height: calc(100vh - 70px);
	display: flex;
	justify-content: center;
	padding: 2.5rem 1.5rem;
	background: var(--color-gray-50);
	box-sizing: border-box;
}

.wrapper {
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: 1.5rem;
}

header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 1rem;
}

.title {
	display: flex;
	align-items: center;
	gap: 10px;
}

h1 {
	margin: 0;
	font-size: 2rem;
	font-weight: 700;
	color: var(--color-gray-900);
	letter-spacing: -0.025em;
}

p {
	margin: 0.4rem 0 0;
	font-size: 0.95rem;
	color: var(--color-gray-500);
}

.toolbar,
.actions {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 0.75rem;
}

.content {
	display: flex;
	align-items: flex-start;
	gap: 2rem;
}

.sidebar {
	flex-shrink: 0;
}

main {
	flex: 1;
	min-width: 0;
}

.scrollable {
	max-height: calc(100vh - 220px);
	overflow-y: auto;
	padding-right: 6px;
	padding-bottom: 1rem;
}

.scrollable::-webkit-scrollbar {
	width: 6px;
}

.scrollable::-webkit-scrollbar-track {
	background: var(--color-gray-100);
	border-radius: 4px;
}

.scrollable::-webkit-scrollbar-thumb {
	background: var(--color-gray-300);
	border-radius: 4px;
}

.scrollable::-webkit-scrollbar-thumb:hover {
	background: var(--color-gray-400);
}

@media (max-width: 768px) {
	.toolbar {
		width: 100%;
	}

	.content {
		flex-direction: column;
	}

	.sidebar,
	main {
		width: 100%;
	}

	.scrollable {
		max-height: none;
	}
}
</style>
