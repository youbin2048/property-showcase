<template>
  <section class="floor-plan card">
    <div class="floor-plan-header">
      <div>
        <p class="eyebrow">平面图</p>
        <h2>{{ floor.title }}</h2>
      </div>
      <div class="legend">
        <span v-for="item in legendItems" :key="item.label">
          <i :style="{ background: item.color }"></i>{{ item.label }}
        </span>
      </div>
    </div>
    <svg viewBox="0 0 680 420" class="plan-canvas" role="img" :aria-label="`${floor.title} 平面图`">
      <image :href="floor.planSvg" width="680" height="420" preserveAspectRatio="xMidYMid meet" />
      <g v-for="region in floor.regions" :key="region.roomId">
        <rect
          :x="region.x"
          :y="region.y"
          :width="region.width"
          :height="region.height"
          rx="18"
          class="room-shape"
          :fill="getStatusColor(roomMap[region.roomId]?.status)"
          :class="{ selected: roomMap[region.roomId]?.id === selectedRoomId }"
          @click="$emit('select-room', region.roomId)"
        />
        <text :x="region.x + region.width / 2" :y="region.y + region.height / 2 - 10" text-anchor="middle" dominant-baseline="middle" class="room-label room-no">
          {{ roomMap[region.roomId]?.roomNo ?? region.roomId }}
        </text>
        <text :x="region.x + region.width / 2" :y="region.y + region.height / 2 + 14" text-anchor="middle" dominant-baseline="middle" class="room-label room-meta">
          {{ roomMap[region.roomId]?.roomType ?? "" }}
        </text>
      </g>
    </svg>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Floor, Room, RoomStatus } from "../data";

const props = defineProps<{
  floor: Floor;
  rooms: Room[];
  selectedRoomId: string | null;
}>();

defineEmits<{
  (e: "select-room", id: string): void;
}>();

const roomMap = computed(() =>
  Object.fromEntries(props.rooms.map((room) => [room.id, room])),
);

const colors: Record<RoomStatus, string> = {
  vacant: "#2d8d64",
  rented: "#8a96a3",
  reserved: "#d3a032",
  offline: "#3f6eb3",
};

const legendItems = [
  { label: "空置可租", color: colors.vacant },
  { label: "已出租", color: colors.rented },
  { label: "已预定", color: colors.reserved },
  { label: "暂未开放", color: colors.offline },
];

function getStatusColor(status?: RoomStatus) {
  return status ? colors[status] : "#d4d8dd";
}
</script>
