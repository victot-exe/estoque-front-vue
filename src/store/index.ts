import { createStore } from 'vuex'

export interface State {
  token: string | null
  isLoading: boolean
}

export const store = createStore<State>({
  state: {
    token: localStorage.getItem('token'),
    isLoading: false
  },
  mutations: {
    setToken(state, token: string) {
      state.token = token
      localStorage.setItem('token', token)
    },
    clearToken(state) {
      state.token = null
      localStorage.removeItem('token')
    },
    setLoading(state, status: boolean) {
      state.isLoading = status
    }
  },
  actions: {
    login({ commit }, token: string) {
      commit('setToken', token)
    },
    logout({ commit }) {
      commit('clearToken')
    },
    setLoading({ commit }, status: boolean) {
      commit('setLoading', status)
    }
  },
  getters: {
    isLoggedIn: state => !!state.token,
    isLoading: state => state.isLoading
  }
})
