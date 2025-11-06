<script setup>
import { useCounter } from "./useCounter";

const { count, inc } = useCounter();
</script>

<template>
  <h1 @click="inc">{{ count }}</h1>
</template>

<style scoped></style>
