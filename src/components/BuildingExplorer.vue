<template>
  <div class="explorer-shell">
    <section class="category-switcher card">
      <div>
        <p class="eyebrow">用途分类</p>
        <h2>{{ categoryLabelMap[selectedCategory] }}</h2>
      </div>
      <div class="tab-row">
        <button
          v-for="category in categories"
          :key="category.id"
          class="tab-button"
          :class="{ active: category.id === selectedCategory }"
          @click="handleSelectCategory(category.id)"
        >
          {{ category.name }}
        </button>
      </div>
    </section>
    <MobileBuildingSelector
      :buildings="availableBuildings"
      :building-floors="buildingFloors"
      :selected-building-id="selectedBuildingId"
      :selected-floor-id="selectedFloorId"
      @select-building="handleSelectBuilding"
      @select-floor="handleSelectFloor"
    />
    <div class="explorer-grid">
      <BuildingNavigator
        :buildings="availableBuildings"
        :building-floors="buildingFloors"
        :selected-building-id="selectedBuildingId"
        :selected-floor-id="selectedFloorId"
        @select-building="handleSelectBuilding"
        @select-floor="handleSelectFloor"
      />
      <FloorPlanViewer
        v-if="selectedFloor"
        :floor="selectedFloor"
        :rooms="floorRooms"
        :selected-room-id="selectedRoomId"
        @select-room="handleSelectRoom"
      />
      <RoomDetailPanel class="desktop-only" :room="selectedRoom" />
    </div>
    <RoomDetailDrawer :open="drawerOpen" :room="selectedRoom" @close="drawerOpen = false" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { categoryDefinitions, categoryLabelMap, type Building, type Floor, type Room, type RoomCategory } from "../data";
import BuildingNavigator from "./BuildingNavigator.vue";
import FloorPlanViewer from "./FloorPlanViewer.vue";
import MobileBuildingSelector from "./MobileBuildingSelector.vue";
import RoomDetailDrawer from "./RoomDetailDrawer.vue";
import RoomDetailPanel from "./RoomDetailPanel.vue";

const props = defineProps<{
  buildings: Building[];
  floors: Floor[];
  rooms: Room[];
  initialCategory?: RoomCategory;
  initialBuildingId?: string;
  initialFloorNumber?: number;
  initialRoomId?: string;
}>();

const categories = categoryDefinitions;
const selectedCategory = ref<RoomCategory>(props.initialCategory ?? "dormitory");

const categoryRooms = computed(() =>
  props.rooms.filter((room) => room.category === selectedCategory.value),
);

const availableBuildings = computed(() => {
  const buildingIds = new Set(categoryRooms.value.map((room) => room.building));
  return props.buildings.filter((building) => buildingIds.has(building.id));
});

function getDefaultBuildingId() {
  if (props.initialBuildingId && availableBuildings.value.some((building) => building.id === props.initialBuildingId)) {
    return props.initialBuildingId;
  }
  return availableBuildings.value[0]?.id ?? props.buildings[0]?.id ?? "A";
}

const selectedBuildingId = ref(getDefaultBuildingId());

const buildingFloors = computed(() =>
  props.floors
    .filter((floor) => floor.buildingId === selectedBuildingId.value)
    .filter((floor) =>
      categoryRooms.value.some(
        (room) => room.building === floor.buildingId && room.floor === floor.floorNumber,
      ),
    )
    .sort((a, b) => a.floorNumber - b.floorNumber),
);

function getDefaultFloorId() {
  if (props.initialFloorNumber) {
    const matched = buildingFloors.value.find((floor) => floor.floorNumber === props.initialFloorNumber);
    if (matched) return matched.id;
  }
  return buildingFloors.value[0]?.id ?? "";
}

const selectedFloorId = ref(getDefaultFloorId());
const selectedRoomId = ref<string | null>(props.initialRoomId ?? null);
const drawerOpen = ref(false);

watch(selectedBuildingId, () => {
  selectedFloorId.value = buildingFloors.value[0]?.id ?? "";
  selectedRoomId.value = null;
  drawerOpen.value = false;
});

watch(selectedCategory, () => {
  selectedBuildingId.value = getDefaultBuildingId();
  selectedFloorId.value = buildingFloors.value[0]?.id ?? "";
  selectedRoomId.value = null;
  drawerOpen.value = false;
});

watch(selectedFloorId, () => {
  selectedRoomId.value = null;
  drawerOpen.value = false;
});

const selectedFloor = computed(() =>
  props.floors.find((floor) => floor.id === selectedFloorId.value) ?? null,
);

const floorRooms = computed(() =>
  props.rooms.filter(
    (room) =>
      room.category === selectedCategory.value &&
      room.building === selectedBuildingId.value &&
      room.floor === selectedFloor.value?.floorNumber,
  ),
);

const selectedRoom = computed(
  () => floorRooms.value.find((room) => room.id === selectedRoomId.value) ?? null,
);

function handleSelectBuilding(id: string) {
  selectedBuildingId.value = id;
}

function handleSelectCategory(category: RoomCategory) {
  selectedCategory.value = category;
}

function handleSelectFloor(id: string) {
  selectedFloorId.value = id;
}

function handleSelectRoom(id: string) {
  selectedRoomId.value = id;
  if (window.innerWidth < 1024) {
    drawerOpen.value = true;
  }
}
</script>
