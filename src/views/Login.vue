<template>
  <div class="min-h-screen bg-gray-900 flex items-center justify-center transition-colors">
    <div class="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md transition-colors">
      <h2 class="text-2xl font-bold text-center mb-6 text-gray-100">Login</h2>
      <form @submit.prevent="handleSubmit">
        <div class="mb-4">
          <label for="email" class="block text-gray-300 font-medium mb-2">E-mail</label>
          <input
            type="email"
            id="email"
            v-model="form.email"
            class="w-full p-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white"
            placeholder="Digite seu e-mail"
            required
          />
          <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
        </div>

        <div class="mb-6">
          <label for="password" class="block text-gray-300 font-medium mb-2">Senha</label>
          <input
            type="password"
            id="password"
            v-model="form.password"
            class="w-full p-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white"
            placeholder="Digite sua senha"
            required
          />
          <p v-if="errors.password" class="text-red-500 text-sm mt-1">{{ errors.password }}</p>
        </div>

        <button
          type="submit"
          class="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition-colors"
        >
          Entrar
        </button>
      </form>
      <p class="text-center text-gray-400 mt-4">
        Não tem uma conta?
        <router-link to="/register" class="text-blue-500 hover:underline">Registre-se</router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import router from '@/router'
import { api } from '@/services/api'
import { reactive } from 'vue'

const form = reactive({ email: '', password: '' })
const errors = reactive({ email: '', password: '' })

const handleSubmit = async () => {
  errors.email = ''
  errors.password = ''

  if (!form.email) {
    errors.email = 'O e-mail é obrigatório.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Por favor, insira um e-mail válido.'
    return
  }
  if (!form.password) {
    errors.password = 'A senha é obrigatória.'
    return
  }

  try{
    const response = await api.post('/login', form)
    localStorage.setItem('token', response.data.token)
    console.log(response.data)
    router.push('/')
  }catch(err: any){
    console.error(err)
    errors.email = 'E-mail ou senha inválidos.'
  }
  console.log('Dados do formulário de login:', form)
}
</script>