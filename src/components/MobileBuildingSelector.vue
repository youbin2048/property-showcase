<template>
  <div class="mobile-selector mobile-only card">
    <div class="mobile-group">
      <label>楼栋</label>
      <div class="tab-row compact">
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
    <div class="mobile-group">
      <label>楼层</label>
      <div class="tab-row compact">
        <button
          v-for="floor in buildingFloors"
          :key="floor.id"
          class="tab-button"
          :class="{ active: floor.id === selectedFloorId }"
          @click="$emit('select-floor', floor.id)"
        >
          {{ floor.floorNumber }}F
        </button>
      </div>
    </div>
  </div>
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
