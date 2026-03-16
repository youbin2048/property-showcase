import type { Building } from "./types";

export const buildings: Building[] = [
  {
    id: "A",
    name: "A栋",
    totalFloors: 5,
    vacantCount: 21,
    usage: "宿舍 / 小面积办公室",
    minPrice: undefined,
    coverImage: "/images/building-a.svg",
    summary: "A栋共 5 层，目前以 3、4、5 层可出租为主，楼层布局接近，适合宿舍型或小面积使用。",
  },
  {
    id: "B",
    name: "B栋",
    totalFloors: 3,
    vacantCount: 1,
    usage: "整层车间 / 厂房",
    minPrice: undefined,
    coverImage: "/images/building-b.svg",
    summary: "B栋当前以 3 层整层大空间为主，约 450 平方米，适合车间、仓储或整层租用。",
  },
  {
    id: "C",
    name: "C栋",
    totalFloors: 6,
    vacantCount: 4,
    usage: "车间 / 办公室 / 单间",
    minPrice: undefined,
    coverImage: "/images/building-c.svg",
    summary: "C栋目前可出租部分包含 1 层整层空间、5 层部分办公室，以及 6 层两间单间。",
  },
];
