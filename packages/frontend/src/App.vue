<script setup lang="ts">
import { ref } from 'vue';
import { client } from './client';

const data = ref<string>('');
const username = ref('');
const password = ref('');
const loginResult = ref('');

async function ping() {
  const { data: res, error } = await client.get();
  if (error) {
    data.value = error.value as any;
  } else {
    data.value = res;
  }
}

async function signIn() {
  const { data, error } = await client['sign-in'].post({
    username: username.value,
    password: password.value
  });

  if (error) {
    loginResult.value = `Error: ${JSON.stringify(error.value)}`;
  } else {
    loginResult.value = `Success: ${JSON.stringify(data)}`;
  }
}
</script>

<template>
  <div class="container">
    <h1>Elysia Eden Demo</h1>

    <div class="section">
      <h2>1. Simple GET</h2>
      <button @click="ping">Ping Server</button>
      <pre v-if="data">{{ data }}</pre>
    </div>

    <div class="section">
      <h2>2. Type-safe POST</h2>
      <div class="form">
        <input v-model="username" placeholder="Username" />
        <input v-model="password" type="password" placeholder="Password" />
        <button @click="signIn">Sign In</button>
      </div>
      <pre v-if="loginResult">{{ loginResult }}</pre>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
  margin: 0 auto;
  font-family: sans-serif;
}

.section {
  margin-bottom: 2rem;
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.form {
  display: flex;
  gap: 0.5rem;
  flex-direction: column;
}

input,
button {
  padding: 0.5rem;
  font-size: 1rem;
}

pre {
  background: #f4f4f4;
  padding: 0.5rem;
  border-radius: 4px;
}
</style>
