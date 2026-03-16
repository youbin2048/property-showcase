export type RoomStatus = "vacant" | "rented" | "reserved" | "offline";
export type RoomCategory = "dormitory" | "office" | "industrial";

export interface Building {
  id: string;
  name: string;
  totalFloors: number;
  vacantCount: number;
  usage: string;
  minPrice?: number;
  coverImage: string;
  summary: string;
}

export interface RoomRegion {
  roomId: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Floor {
  id: string;
  buildingId: string;
  floorNumber: number;
  title: string;
  planSvg: string;
  roomIds: string[];
  regions: RoomRegion[];
}

export interface Room {
  id: string;
  roomNo: string;
  category: RoomCategory;
  building: string;
  floor: number;
  area?: number;
  price?: number;
  depositRule?: string;
  roomType: string;
  orientation?: string;
  status: RoomStatus;
  purpose: string[];
  decoration?: string;
  facilities: string[];
  description: string;
  images: string[];
  contactPhone: string;
  contactWechat: string;
  hasVrTour: boolean;
  vrTourPath?: string;
  featured?: boolean;
}

export interface ContactInfo {
  phone: string;
  wechat: string;
  serviceHours: string;
  note: string;
}

export interface CategoryDefinition {
  id: RoomCategory;
  name: string;
  description: string;
  suitableFor: string;
}
