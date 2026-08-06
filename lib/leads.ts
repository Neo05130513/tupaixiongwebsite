import { z } from "zod";

export const leadTypeValues = ["store", "vehicle", "asset"] as const;

export const leadTypeLabels: Record<(typeof leadTypeValues)[number], string> = {
  store: "门店合作",
  vehicle: "车辆托管",
  asset: "资产合作",
};

export const leadSchema = z.object({
  type: z.enum(leadTypeValues),
  contactName: z.string().trim().min(2, "请填写联系人姓名").max(30),
  phone: z
    .string()
    .trim()
    .regex(/^1[3-9]\d{9}$/, "请填写正确的手机号码"),
  city: z.string().trim().min(2, "请填写所在城市").max(40),
  district: z.string().trim().max(50).optional().default(""),
  businessName: z.string().trim().max(80).optional().default(""),
  resourceScale: z.string().trim().min(1, "请选择资源规模").max(50),
  experience: z.string().trim().max(120).optional().default(""),
  notes: z.string().trim().max(800).optional().default(""),
  consent: z.literal(true, {
    error: "请同意隐私政策后提交",
  }),
  website: z.string().max(0).optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const leadStatusValues = [
  "new",
  "contacted",
  "qualified",
  "signed",
  "closed",
] as const;

export type LeadStatus = (typeof leadStatusValues)[number];

export const leadStatusLabels: Record<LeadStatus, string> = {
  new: "待联系",
  contacted: "已联系",
  qualified: "有效意向",
  signed: "已合作",
  closed: "已关闭",
};

export type LeadRecord = {
  id: string;
  submittedAt: string;
  updatedAt: string;
  ip: string;
  status: LeadStatus;
  adminNote: string;
  lead: LeadInput;
};

export const adminLeadUpdateSchema = z.object({
  status: z.enum(leadStatusValues),
  adminNote: z.string().trim().max(2000, "跟进备注不能超过2000字"),
});

export type AdminLeadUpdate = z.infer<typeof adminLeadUpdateSchema>;
