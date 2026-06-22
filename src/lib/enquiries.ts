import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "enquiries.json");

export type EnquiryKind = "urgent" | "general";
export type EnquiryStatus = "new" | "contacted" | "resolved";

export interface Enquiry {
  id: string;
  createdAt: string;
  kind: EnquiryKind;
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
  status: EnquiryStatus;
}

async function ensureFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf-8");
  }
}

export async function getEnquiries(): Promise<Enquiry[]> {
  await ensureFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  try {
    return JSON.parse(raw) as Enquiry[];
  } catch {
    return [];
  }
}

export async function addEnquiry(
  data: Omit<Enquiry, "id" | "createdAt" | "status">
): Promise<Enquiry> {
  const enquiries = await getEnquiries();
  const enquiry: Enquiry = {
    ...data,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  };
  enquiries.unshift(enquiry);
  await fs.writeFile(DATA_FILE, JSON.stringify(enquiries, null, 2), "utf-8");
  return enquiry;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<Enquiry | null> {
  const enquiries = await getEnquiries();
  const idx = enquiries.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  enquiries[idx].status = status;
  await fs.writeFile(DATA_FILE, JSON.stringify(enquiries, null, 2), "utf-8");
  return enquiries[idx];
}
