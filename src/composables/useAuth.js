import { ref } from 'vue'
import { authService } from '@/services/auth'

const user = ref(null)

export const useAuth = () => {
	const loadUser = async () => {
		user.value = await authService.getMe()
	}

	const clearUser = () => {
		user.value = null
	}

	const hasRole = (roles) => roles.includes(user.value?.role?.name)

	return { user, loadUser, clearUser, hasRole }
}
