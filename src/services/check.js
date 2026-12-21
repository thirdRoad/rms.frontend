import { api } from '@/api/client'

class CheckService {
	async getCheckList(params = {}) {
		const response = await api.get('/checks/', { params })
		return response.data.data
	}

	async getCheck(id) {
		const response = await api.get(`/checks/${id}`)
		return response.data.data
	}

	async getTableCheck(tableId) {
		const response = await api.get(`/tables/${tableId}/check`, {
			validateStatus: (status) => status === 200 || status === 404,
		})
		return response.status === 200 ? response.data.data : null
	}

	// Open an empty check and make table occupied
	async createCheck(tableId) {
		const response = await api.post('/checks/', { table_id: tableId })
		return response.data.data
	}

	// if quantity 0 remove the product
	async updateProducts(id, products) {
		const response = await api.patch(`/checks/${id}/products`, { products })
		return response.data.data
	}

	async payCheck(id) {
		const response = await api.post(`/checks/${id}/paid`)
		return response.data.data
	}

	async cancelCheck(id) {
		const response = await api.post(`/checks/${id}/cancelled`)
		return response.data.data
	}
}

export const checkService = new CheckService()
