// poultrybook/types.ts

export type PoultryType = "Broiler" | "Layer";

export type BatchStatus = "Active" | "Completed" | "Archived";

export type HealthStatus = "Healthy" | "Sick" | "Under Treatment" | "Recovered";

export type FeedType =
  | "Chick Starter"
  | "Broiler Starter"
  | "Broiler Finisher"
  | "Grower Feed"
  | "Layer Mash"
  | "Other";

export type HealthRecordType =
  "Vaccination" | "Medication" | "Disease Report" | "Veterinary Visit";

export type TransactionType = "Income" | "Expense";

// 1. Poultry batch record
export interface PoultryBatch {
  id: string;
  batchName: string;
  poultryType: PoultryType;
  quantity: number;
  arrivalDate: string;
  ageInWeeks: number;
  status: BatchStatus;
  notes?: string;
}

// 2. Feed record
export interface FeedRecord {
  id: string;
  batchId: string;
  feedType: FeedType;
  quantityKg: number;
  date: string;
  cost: number;
  notes?: string;
}

// 3. Mortality record
export interface MortalityRecord {
  id: string;
  batchId: string;
  quantity: number;
  date: string;
  reason?: string;
}

// 4. Egg production record
export interface EggProductionRecord {
  id: string;
  batchId: string;
  date: string;
  eggsCollected: number;
  damagedEggs: number;
  eggsSold: number;
  notes?: string;
}

// 5. Poultry health record
export interface HealthRecord {
  id: string;
  batchId: string;
  recordType: HealthRecordType;
  healthStatus: HealthStatus;
  date: string;
  description: string;
  nextSchedule?: string;
}

// 6. Farm financial record
export interface FarmTransaction {
  id: string;
  transactionType: TransactionType;
  category: string;
  amount: number;
  date: string;
  description?: string;
}

// Sample objects
export const sampleBatch: PoultryBatch = {
  id: "PB001",
  batchName: "Broiler Batch A",
  poultryType: "Broiler",
  quantity: 100,
  arrivalDate: "2026-12-01",
  ageInWeeks: 4,
  status: "Active",
};

export const sampleFeed: FeedRecord = {
  id: "FR001",
  batchId: "PB001",
  feedType: "Broiler Starter",
  quantityKg: 10,
  date: "2026-12-17",
  cost: 15000,
};

export const sampleMortality: MortalityRecord = {
  id: "MR001",
  batchId: "PB001",
  quantity: 2,
  date: "2026-12-17",
  reason: "Sample record",
};

export const sampleEggProduction: EggProductionRecord = {
  id: "EP001",
  batchId: "PB002",
  date: "2026-12-17",
  eggsCollected: 80,
  damagedEggs: 3,
  eggsSold: 50,
};

export const sampleHealth: HealthRecord = {
  id: "HR001",
  batchId: "PB001",
  recordType: "Vaccination",
  healthStatus: "Healthy",
  date: "2026-12-17",
  description: "Routine vaccination",
};

export const sampleTransaction: FarmTransaction = {
  id: "FT001",
  transactionType: "Expense",
  category: "Feed Purchase",
  amount: 15000,
  date: "2026-12-17",
  description: "Purchase of poultry feed",
};
