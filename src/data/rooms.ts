import type { Room } from "./types";

const commonContact = {
  contactPhone: "138-0000-0000",
  contactWechat: "leasing-service",
};

export const rooms: Room[] = [
  { id: "A-301", roomNo: "A-301", category: "dormitory", building: "A", floor: 3, roomType: "单间", area: 34, status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 3层标准单间。", images: ["/images/rooms/a-301-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-302", roomNo: "A-302", category: "dormitory", building: "A", floor: 3, roomType: "单间", area: 22, status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 3层紧凑型单间。", images: ["/images/rooms/a-302-1.svg"], hasVrTour: true, vrTourPath: "/tours/a-302/", featured: true, ...commonContact },
  { id: "A-303", roomNo: "A-303", category: "dormitory", building: "A", floor: 3, roomType: "单间", area: 24, status: "reserved", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 3层中段单间。", images: ["/images/rooms/a-303-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-304", roomNo: "A-304", category: "dormitory", building: "A", floor: 3, roomType: "单间", area: 26, status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 3层可出租单间。", images: ["/images/rooms/a-304-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-305", roomNo: "A-305", category: "dormitory", building: "A", floor: 3, roomType: "大单间", area: 40, status: "vacant", purpose: ["居住", "办公"], facilities: ["窗户", "基础照明"], description: "A栋 3层大房间。", images: ["/images/rooms/a-305-1.svg"], hasVrTour: false, featured: true, ...commonContact },
  { id: "A-306", roomNo: "A-306", category: "dormitory", building: "A", floor: 3, roomType: "套间", area: 36, status: "vacant", purpose: ["居住"], facilities: ["基础照明", "分区"], description: "A栋 3层下排左侧套间。", images: ["/images/rooms/a-306-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-307", roomNo: "A-307", category: "dormitory", building: "A", floor: 3, roomType: "套间", area: 34, status: "rented", purpose: ["居住"], facilities: ["基础照明", "分区"], description: "A栋 3层下排右侧套间。", images: ["/images/rooms/a-307-1.svg"], hasVrTour: false, ...commonContact },

  { id: "A-401", roomNo: "A-401", category: "dormitory", building: "A", floor: 4, roomType: "单间", status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 4层标准单间，布局与 3 层接近。", images: ["/images/rooms/a-401-1.svg"], hasVrTour: false, featured: true, ...commonContact },
  { id: "A-402", roomNo: "A-402", category: "dormitory", building: "A", floor: 4, roomType: "单间", status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 4层单间。", images: ["/images/rooms/a-402-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-403", roomNo: "A-403", category: "dormitory", building: "A", floor: 4, roomType: "单间", status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 4层单间。", images: ["/images/rooms/a-403-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-404", roomNo: "A-404", category: "dormitory", building: "A", floor: 4, roomType: "单间", status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 4层单间。", images: ["/images/rooms/a-304-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-405", roomNo: "A-405", category: "dormitory", building: "A", floor: 4, roomType: "大单间", status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 4层大房间。", images: ["/images/rooms/a-305-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-406", roomNo: "A-406", category: "dormitory", building: "A", floor: 4, roomType: "套间", status: "vacant", purpose: ["居住"], facilities: ["基础照明", "分区"], description: "A栋 4层套间。", images: ["/images/rooms/a-306-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-407", roomNo: "A-407", category: "dormitory", building: "A", floor: 4, roomType: "套间", status: "vacant", purpose: ["居住"], facilities: ["基础照明", "分区"], description: "A栋 4层套间。", images: ["/images/rooms/a-307-1.svg"], hasVrTour: false, ...commonContact },

  { id: "A-501", roomNo: "A-501", category: "dormitory", building: "A", floor: 5, roomType: "单间", status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 5层标准单间。", images: ["/images/rooms/a-401-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-502", roomNo: "A-502", category: "dormitory", building: "A", floor: 5, roomType: "单间", status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 5层单间。", images: ["/images/rooms/a-302-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-503", roomNo: "A-503", category: "dormitory", building: "A", floor: 5, roomType: "单间", status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 5层单间。", images: ["/images/rooms/a-303-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-504", roomNo: "A-504", category: "dormitory", building: "A", floor: 5, roomType: "单间", status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 5层单间。", images: ["/images/rooms/a-304-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-505", roomNo: "A-505", category: "dormitory", building: "A", floor: 5, roomType: "大单间", status: "vacant", purpose: ["居住"], facilities: ["窗户", "基础照明"], description: "A栋 5层大房间。", images: ["/images/rooms/a-305-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-506", roomNo: "A-506", category: "dormitory", building: "A", floor: 5, roomType: "套间", status: "vacant", purpose: ["居住"], facilities: ["基础照明", "分区"], description: "A栋 5层套间。", images: ["/images/rooms/a-306-1.svg"], hasVrTour: false, ...commonContact },
  { id: "A-507", roomNo: "A-507", category: "dormitory", building: "A", floor: 5, roomType: "套间", status: "vacant", purpose: ["居住"], facilities: ["基础照明", "分区"], description: "A栋 5层套间。", images: ["/images/rooms/a-307-1.svg"], hasVrTour: false, ...commonContact },

  { id: "B-301", roomNo: "B-301", category: "industrial", building: "B", floor: 3, roomType: "整层车间", area: 450, status: "vacant", purpose: ["厂房", "仓储"], facilities: ["整层空间", "大开间"], description: "B栋 3层整层大空间，约 450 平方米。", images: ["/images/rooms/b-501-1.svg"], hasVrTour: false, featured: true, ...commonContact },

  { id: "C-101", roomNo: "C-101", category: "industrial", building: "C", floor: 1, roomType: "整层车间", area: 500, status: "vacant", purpose: ["厂房", "仓储"], facilities: ["整层空间", "大开间"], description: "C栋 1层整层大空间，约 500 平方米。", images: ["/images/rooms/b-601-1.svg"], hasVrTour: false, featured: true, ...commonContact },
  { id: "C-501", roomNo: "C-501", category: "office", building: "C", floor: 5, roomType: "办公室", status: "vacant", purpose: ["办公"], facilities: ["基础照明", "窗户"], description: "C栋 5层可出租办公室。", images: ["/images/rooms/c-302-1.svg"], hasVrTour: false, ...commonContact },
  { id: "C-502", roomNo: "C-502", category: "office", building: "C", floor: 5, roomType: "办公室", status: "vacant", purpose: ["办公"], facilities: ["基础照明", "窗户"], description: "C栋 5层可出租办公室。", images: ["/images/rooms/c-303-1.svg"], hasVrTour: false, ...commonContact },
  { id: "C-503", roomNo: "C-503", category: "office", building: "C", floor: 5, roomType: "办公室", status: "offline", purpose: ["办公"], facilities: ["基础照明"], description: "C栋 5层预留房间，细节待补充。", images: ["/images/rooms/c-303-1.svg"], hasVrTour: false, ...commonContact },
  { id: "C-601", roomNo: "C-601", category: "dormitory", building: "C", floor: 6, roomType: "单间", status: "vacant", purpose: ["居住"], facilities: ["基础照明", "窗户"], description: "C栋 6层单间。", images: ["/images/rooms/c-201-1.svg"], hasVrTour: false, ...commonContact },
  { id: "C-602", roomNo: "C-602", category: "dormitory", building: "C", floor: 6, roomType: "单间", status: "vacant", purpose: ["居住"], facilities: ["基础照明", "窗户"], description: "C栋 6层单间。", images: ["/images/rooms/c-302-1.svg"], hasVrTour: false, ...commonContact },
];
