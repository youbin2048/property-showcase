<template>
  <aside class="room-panel card">
    <template v-if="room">
      <div class="room-panel-header">
        <div>
          <p class="eyebrow">房间详情</p>
          <h2>{{ room.roomNo }}</h2>
        </div>
        <span class="status-chip" :class="`status-${room.status}`">{{ statusText[room.status] }}</span>
      </div>
      <img class="detail-image" :src="room.images[0]" :alt="`${room.roomNo} 房源图片`" />
      <p class="tag-text">{{ categoryLabelMap[room.category] }} · {{ room.building }} 栋 {{ room.floor }} 层</p>
      <p class="room-description">{{ room.description }}</p>
      <dl class="detail-grid">
        <div><dt>面积</dt><dd>{{ formatArea(room.area) }}</dd></div>
        <div><dt>租金</dt><dd>{{ formatPrice(room.price) }}</dd></div>
        <div><dt>押付</dt><dd>{{ room.depositRule || "待补充" }}</dd></div>
        <div><dt>房型</dt><dd>{{ room.roomType }}</dd></div>
        <div><dt>朝向</dt><dd>{{ room.orientation || "未填写" }}</dd></div>
        <div><dt>用途</dt><dd>{{ room.purpose.join(" / ") }}</dd></div>
        <div><dt>装修</dt><dd>{{ room.decoration || "待补充" }}</dd></div>
        <div><dt>配套</dt><dd>{{ room.facilities.length ? room.facilities.join("、") : "待补充" }}</dd></div>
      </dl>
      <div class="contact-box">
        <strong>电话 {{ room.contactPhone }}</strong>
        <span>微信 {{ room.contactWechat }}</span>
      </div>
      <VrTourButton :room="room" />
    </template>
    <template v-else>
      <div class="empty-state">
        <p class="eyebrow">房间详情</p>
        <h2>请选择房间查看详情</h2>
        <p>点击平面图上的房间后，这里会同步显示面积、租金、图片和联系方式。</p>
      </div>
    </template>
  </aside>
</template>

<script setup lang="ts">
import { categoryLabelMap, type Room, type RoomStatus } from "../data";
import VrTourButton from "./VrTourButton.vue";

defineProps<{ room: Room | null }>();

const statusText: Record<RoomStatus, string> = {
  vacant: "可租",
  rented: "已出租",
  reserved: "已预定",
  offline: "暂未开放",
};

function formatArea(area?: number) {
  return typeof area === "number" ? `${area} ㎡` : "待补充";
}

function formatPrice(price?: number) {
  return typeof price === "number" ? `¥${price} / 月` : "待补充";
}
</script>
