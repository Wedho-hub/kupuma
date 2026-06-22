import { z } from "zod";

export const enquirySchema = z.object({
  kind: z.enum(["urgent", "general"]),
  name: z.string().min(2, "Please enter your full name").max(100),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number").max(20),
  service: z.string().min(2).max(100),
  location: z.string().max(150).optional().default(""),
  message: z.string().min(5, "Please tell us a little more").max(2000),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
