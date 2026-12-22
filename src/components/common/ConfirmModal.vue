<script setup>
import AppButton from './AppButton.vue'
import AppModal from './AppModal.vue'

defineProps({
	show: {
		type: Boolean,
		default: false,
	},
	itemName: {
		type: String,
		default: 'this item',
	},
	title: {
		type: String,
		default: 'Delete Item?',
	},
	action: {
		type: String,
		default: 'delete',
	},
	confirmLabel: {
		type: String,
		default: 'Delete',
	},
	cancelLabel: {
		type: String,
		default: 'Cancel',
	},
})

const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
	<AppModal :show="show" :title="title" @close="emit('cancel')">
		<template #icon><div class="icon">!</div></template>

		<p>
			Are you sure you want to {{ action }} <strong>{{ itemName }}</strong
			>? This action cannot be undone.
		</p>

		<template #actions>
			<AppButton variant="secondary" @click="emit('cancel')">{{ cancelLabel }}</AppButton>
			<AppButton @click="emit('confirm')">{{ confirmLabel }}</AppButton>
		</template>
	</AppModal>
</template>

<style scoped>
.icon {
	width: 55px;
	height: 55px;
	margin: 0 auto 18px;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 50%;
	background: var(--color-primary-light);
	color: var(--color-primary);
	font-size: 30px;
	font-weight: 700;
}

p {
	margin: 0;
	color: var(--color-gray-500);
	font-size: 14px;
	line-height: 1.6;
	text-align: center;
}

strong {
	color: var(--color-gray-700);
}
</style>
