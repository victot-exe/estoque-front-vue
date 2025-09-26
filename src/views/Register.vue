<template>
  <div class="min-h-screen bg-gray-900 flex items-center justify-center transition-colors">
    <div class="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md transition-colors">
      <h2 class="text-2xl font-bold text-center mb-6 text-gray-100">Registro</h2>
      <form @submit.prevent="handleSubmit">
        <div class="mb-4">
          <label for="name" class="block text-gray-300 font-medium mb-2">Nome</label>
          <input
            type="text"
            id="name"
            v-model="form.name"
            class="w-full p-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white"
            placeholder="Digite seu nome"
            required
            maxlength="255"
          />
          <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
        </div>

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

        <div class="mb-4">
          <label for="password" class="block text-gray-300 font-medium mb-2">Senha</label>
          <input
            type="password"
            id="password"
            v-model="form.password"
            class="w-full p-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white"
            placeholder="Digite sua senha"
            required
            minlength="6"
          />
          <p v-if="errors.password" class="text-red-500 text-sm mt-1">{{ errors.password }}</p>
        </div>

        <div class="mb-6">
          <label for="password_confirmation" class="block text-gray-300 font-medium mb-2">Confirmar Senha</label>
          <input
            type="password"
            id="password_confirmation"
            v-model="form.password_confirmation"
            class="w-full p-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white"
            placeholder="Confirme sua senha"
            required
          />
          <p v-if="errors.password_confirmation" class="text-red-500 text-sm mt-1">{{ errors.password_confirmation }}</p>
        </div>

        <button
          type="submit"
          class="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition-colors"
        >
          Registrar
        </button>
      </form>
      <p class="text-center text-gray-400 mt-4">
        Já tem uma conta?
        <router-link to="/login" class="text-blue-500 hover:underline">Faça login</router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import router from '@/router'
import { api } from '@/services/api'
import { reactive } from 'vue'

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const handleSubmit = async () => {
  errors.name = ''
  errors.email = ''
  errors.password = ''
  errors.password_confirmation = ''

  if (!form.name) {
    errors.name = 'O nome é obrigatório.'
    return
  }
  if (form.name.length > 255) {
    errors.name = 'O nome não pode ter mais de 255 caracteres.'
    return
  }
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
  if (form.password.length < 6) {
    errors.password = 'A senha deve ter pelo menos 6 caracteres.'
    return
  }
  if (!form.password_confirmation) {
    errors.password_confirmation = 'A confirmação da senha é obrigatória.'
    return
  }
  if (form.password !== form.password_confirmation) {
    errors.password_confirmation = 'As senhas não coincidem.'
    return
  }
  try {
    const response = await api.post('register', form)
    localStorage.setItem('token', response.data.token)
    console.log(response.data)
    router.push('/')
  } catch (err: any) {
    console.log(err)
  }

  console.log('Dados do formulário de registro:', form)
}
</script>