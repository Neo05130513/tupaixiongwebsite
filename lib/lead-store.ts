import { appendFile, mkdir, readFile } from "node:fs/promises";
import { createHash, randomUUID } from "node:crypto";
import { dirname, isAbsolute, resolve } from "node:path";
import {
  leadSchema,
  leadStatusValues,
  type AdminLeadUpdate,
  type LeadInput,
  type LeadRecord,
  type LeadStatus,
} from "@/lib/leads";

type LeadCreatedEvent = LeadRecord & {
  schemaVersion: 2;
  event: "lead.created";
};

type LeadUpdatedEvent = AdminLeadUpdate & {
  schemaVersion: 2;
  event: "lead.updated";
  id: string;
  updatedAt: string;
};

const globalForLeadStore = globalThis as typeof globalThis & {
  tupaixiongLeadWriteQueue?: Promise<void>;
};

function isLeadStatus(value: unknown): value is LeadStatus {
  return leadStatusValues.includes(value as LeadStatus);
}

function legacyLeadId(line: string) {
  return (
    "LEGACY-" + createHash("sha256").update(line).digest("hex").slice(0, 12)
  );
}

export function getLeadFilePath() {
  const configuredPath = process.env.LEAD_FILE_PATH?.trim();
  if (configuredPath) {
    if (!isAbsolute(configuredPath)) {
      throw new Error("LEAD_FILE_PATH_MUST_BE_ABSOLUTE");
    }
    return configuredPath;
  }

  if (process.env.NODE_ENV !== "production") {
    return resolve(
      /* turbopackIgnore: true */ process.cwd(),
      ".local-data/leads.jsonl"
    );
  }

  return null;
}

async function appendEvent(event: LeadCreatedEvent | LeadUpdatedEvent) {
  const filePath = getLeadFilePath();
  if (!filePath) {
    throw new Error("LEAD_STORAGE_NOT_CONFIGURED");
  }

  const write = async () => {
    await mkdir(/* turbopackIgnore: true */ dirname(filePath), {
      recursive: true
    });
    await appendFile(
      /* turbopackIgnore: true */ filePath,
      JSON.stringify(event) + "\n",
      "utf8"
    );
  };

  const pending = (
    globalForLeadStore.tupaixiongLeadWriteQueue || Promise.resolve()
  )
    .catch(() => undefined)
    .then(write);
  globalForLeadStore.tupaixiongLeadWriteQueue = pending;
  await pending;
}

export function parseLeadLog(content: string) {
  const records = new Map<string, LeadRecord>();

  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    let data: unknown;
    try {
      data = JSON.parse(trimmed);
    } catch {
      continue;
    }

    if (!data || typeof data !== "object") continue;
    const entry = data as Record<string, unknown>;

    if (entry.event === "lead.updated") {
      const id = typeof entry.id === "string" ? entry.id : "";
      const existing = records.get(id);
      if (!existing || !isLeadStatus(entry.status)) continue;

      records.set(id, {
        ...existing,
        status: entry.status,
        adminNote:
          typeof entry.adminNote === "string"
            ? entry.adminNote.slice(0, 2000)
            : existing.adminNote,
        updatedAt:
          typeof entry.updatedAt === "string"
            ? entry.updatedAt
            : existing.updatedAt,
      });
      continue;
    }

    const parsedLead = leadSchema.safeParse(entry.lead);
    if (!parsedLead.success || typeof entry.submittedAt !== "string") continue;

    const isCreatedEvent = entry.event === "lead.created";
    const id =
      isCreatedEvent && typeof entry.id === "string"
        ? entry.id
        : legacyLeadId(trimmed);
    const status = isLeadStatus(entry.status) ? entry.status : "new";

    records.set(id, {
      id,
      submittedAt: entry.submittedAt,
      updatedAt:
        typeof entry.updatedAt === "string"
          ? entry.updatedAt
          : entry.submittedAt,
      ip: typeof entry.ip === "string" ? entry.ip : "unknown",
      status,
      adminNote: typeof entry.adminNote === "string" ? entry.adminNote : "",
      lead: parsedLead.data,
    });
  }

  return Array.from(records.values()).sort((a, b) =>
    b.submittedAt.localeCompare(a.submittedAt),
  );
}

export async function listLeads() {
  const filePath = getLeadFilePath();
  if (!filePath) {
    throw new Error("LEAD_STORAGE_NOT_CONFIGURED");
  }

  try {
    return parseLeadLog(
      await readFile(/* turbopackIgnore: true */ filePath, "utf8")
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

export async function saveLead(
  lead: LeadInput,
  submittedAt: string,
  ip: string,
) {
  const record: LeadRecord = {
    id:
      "TPX-" +
      submittedAt.slice(0, 10).replaceAll("-", "") +
      "-" +
      randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase(),
    submittedAt,
    updatedAt: submittedAt,
    ip,
    status: "new",
    adminNote: "",
    lead,
  };

  await appendEvent({ schemaVersion: 2, event: "lead.created", ...record });
  return record;
}

export async function updateLead(id: string, update: AdminLeadUpdate) {
  const existing = (await listLeads()).find((record) => record.id === id);
  if (!existing) return null;

  const updatedAt = new Date().toISOString();
  await appendEvent({
    schemaVersion: 2,
    event: "lead.updated",
    id,
    updatedAt,
    ...update,
  });

  return { ...existing, ...update, updatedAt } satisfies LeadRecord;
}
