<template>
  <div class="tour-viewer">
    <div ref="viewerRef" class="tour-stage"></div>
    <div class="tour-points">
      <button
        v-for="scene in scenes"
        :key="scene.id"
        :class="{ active: activeSceneId === scene.id }"
        @click="switchScene(scene.id)"
      >
        {{ scene.name }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";

interface SceneDef {
  id: string;
  name: string;
  image: string;
  linkTo?: string;
}

const props = defineProps<{
  scenes: SceneDef[];
}>();

const viewerRef = ref<HTMLElement | null>(null);
const activeSceneId = ref(props.scenes[0]?.id ?? "");
const sceneMap = new Map<string, any>();

function switchScene(id: string) {
  const scene = sceneMap.get(id);
  if (!scene) return;
  scene.switchTo({ transitionDuration: 600 });
  activeSceneId.value = id;
}

onMounted(() => {
  if (!viewerRef.value) return;

  import("marzipano").then((module) => {
    const Marzipano = module.default;
    const viewer = new Marzipano.Viewer(viewerRef.value!, {
      controls: { mouseViewMode: "drag" },
    });
    const geometry = new Marzipano.EquirectGeometry([{ width: 2048 }]);

    props.scenes.forEach((sceneDef) => {
      const source = Marzipano.ImageUrlSource.fromString(sceneDef.image);
      const view = new Marzipano.RectilinearView({ yaw: 0, pitch: 0, fov: Math.PI / 2 });
      const scene = viewer.createScene({ source, geometry, view });
      sceneMap.set(sceneDef.id, scene);
    });

    props.scenes.forEach((sceneDef) => {
      if (!sceneDef.linkTo) return;
      const currentScene = sceneMap.get(sceneDef.id);
      if (!currentScene) return;
      const element = document.createElement("button");
      element.className = "tour-hotspot";
      element.textContent = "下一个点位";
      element.addEventListener("click", () => switchScene(sceneDef.linkTo!));
      currentScene.hotspotContainer().createHotspot(element, { yaw: 0.4, pitch: -0.1 });
    });

    switchScene(props.scenes[0]?.id ?? "");
  });
});
</script>
