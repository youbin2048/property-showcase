import type { CategoryDefinition, ContactInfo, RoomCategory } from "./types";

export const siteMeta = {
  title: "Property Showcase",
  subtitle: "按用途查看可租房源",
  description: "面向手机端的静态房源展示门户，支持按用途分类浏览、楼层平面图查看和重点房源展示。",
};

export const contactInfo: ContactInfo = {
  phone: "138-0000-0000",
  wechat: "leasing-service",
  serviceHours: "每日 09:00 - 20:00",
  note: "先看房型和可出租楼层，再联系确认最新空置状态与看房时间。",
};

export const categoryDefinitions: CategoryDefinition[] = [
  {
    id: "dormitory",
    name: "宿舍",
    description: "以单间、套间和员工宿舍为主，先看楼层布局，再看具体房号。",
    suitableFor: "员工宿舍 / 长住 / 短中期入住",
  },
  {
    id: "office",
    name: "办公室",
    description: "以办公室、套间办公和小面积办公房间为主。",
    suitableFor: "工作室 / 小团队 / 接待办公",
  },
  {
    id: "industrial",
    name: "厂房 / 仓库",
    description: "以整层大空间、车间和仓储型房源为主。",
    suitableFor: "车间 / 仓储 / 整层租用",
  },
];

export const categoryLabelMap: Record<RoomCategory, string> = {
  dormitory: "宿舍",
  office: "办公室",
  industrial: "厂房 / 仓库",
};
