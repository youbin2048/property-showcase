<template>
  <a v-if="room.hasVrTour && room.vrTourPath" class="button button-primary button-block" :href="room.vrTourPath">
    进入全景看房
  </a>
</template>

<script setup lang="ts">
import type { Room } from "../data";

defineProps<{ room: Room }>();
</script>
