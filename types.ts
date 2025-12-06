export type Role = 'Leader' | 'Team';

export interface User {
  username: string;
  name: string;
  whatsapp: string;
  role: Role;
  registeredAt: string;
}

export interface Account {
  id: string;
  data: string; // "id:pass:cookie"
  status: 'Unknown' | 'Working' | 'Dead';
  addedBy: string;
}

export interface NumberEntry {
  number: string;
  assignedTo: string | null; // username
  status: 'Available' | 'Assigned' | 'Working' | 'Dead' | 'NoCode';
}

export interface DashboardPost {
  id: string;
  title: string;
  content: string;
  date: string;
  type: 'Welcome' | 'Update' | 'Alert' | 'Info';
}

export interface OTPRecord {
  dt: string; // DateTime
  to: string; // Number
  country: string;
  service: string;
  msg: string; // Message body containing code
}

export const ADMIN_PASSWORD_HASH = "noor123$$1"; // In real app, hash this.

// API 1 (IMS Endpoint)
export const OTP_API_1 = "http://147.135.212.197/crapi/ims/viewstats?token=(QlRCRTRqd1qCaY9qSG2OSEd_bIFKZnl1XIVlXkeNaXuHV3Fffg==)&dt1=2025-03-16%2011:00:00&dt2=2200-03-18%20%2010:00:00&records=25";

// API 2 (ST Endpoint)
export const OTP_API_2 = "http://147.135.212.197/crapi/st/viewstats?token=(RlVQNEVBhmRibFJ6aWWFa2WUgHqFZHVWiX9Td1ZpllOHkmZbR2k=)&dt1=2025-10-01%2000:00:00&dt2=2100-12-02%2023:59:59&records=25";