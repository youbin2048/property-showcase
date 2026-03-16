<template>
  <transition name="drawer">
    <div v-if="open" class="drawer-mask" @click.self="$emit('close')">
      <div class="drawer-panel">
        <button class="drawer-close" type="button" @click="$emit('close')">关闭</button>
        <RoomDetailPanel :room="room" />
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import type { Room } from "../data";
import RoomDetailPanel from "./RoomDetailPanel.vue";

defineProps<{
  open: boolean;
  room: Room | null;
}>();

defineEmits<{
  (e: "close"): void;
}>();
</script>
