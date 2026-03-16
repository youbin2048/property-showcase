<template>
  <aside class="navigator card desktop-only">
    <div class="navigator-section">
      <p class="eyebrow">楼栋</p>
      <div class="tab-row">
        <button
          v-for="building in buildings"
          :key="building.id"
          class="tab-button"
          :class="{ active: building.id === selectedBuildingId }"
          @click="$emit('select-building', building.id)"
        >
          {{ building.name }}
        </button>
      </div>
    </div>
    <div class="navigator-section">
      <p class="eyebrow">楼层</p>
      <div class="floor-list">
        <button
          v-for="floor in buildingFloors"
          :key="floor.id"
          class="floor-button"
          :class="{ active: floor.id === selectedFloorId }"
          @click="$emit('select-floor', floor.id)"
        >
          {{ floor.floorNumber }} 层
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import type { Building, Floor } from "../data";

defineProps<{
  buildings: Building[];
  buildingFloors: Floor[];
  selectedBuildingId: string;
  selectedFloorId: string;
}>();

defineEmits<{
  (e: "select-building", id: string): void;
  (e: "select-floor", id: string): void;
}>();
</script>
