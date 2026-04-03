import axiosClient from './axiosClient'

const authApi = {
  // 🔐 login
  login: (data) => {
    return axiosClient.post('/auth/login', data)
  },

  // 📝 register (nếu có)
  register: (data) => {
    return axiosClient.post('/api/auth/register', data)
  },

  // 👤 lấy thông tin user
  getProfile: () => {
    return axiosClient.get('/api/users/me')
  },

  // 🚪 logout
  logout: () => {
    localStorage.removeItem('token')
  },
}

export default authApi
