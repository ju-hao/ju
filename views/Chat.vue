<template>
  <div class="ai-chat">
    <el-input v-model="prompt" placeholder="输入你的问题" @keyup.enter="sendMessage" />
    <el-button @click="sendMessage">发送</el-button>
    <div v-if="response" class="response">{{ response }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { openaiService } from '@/services/aiService';

const prompt = ref('');
const response = ref('');

async function sendMessage() {
  if (prompt.value) {
    try {
      response.value = await openaiService.generateText(prompt.value);
    } catch (error) {
      console.error('Error:', error);
    }
  }
}
</script>