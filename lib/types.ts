export type PlanType = "monthly" | "yearly";
export type SubscriptionStatus =
  | "active"
  | "inactive"
  | "canceled"
  | "past_due";
export type WinnerStatus = "pending" | "approved" | "paid" | "rejected";

export interface Charity {
  id: string;
  name: string;
  description: string;
  image: string | null;
}

export interface Score {
  id: string;
  user_id: string;
  score: number;
  date: string;
  created_at: string;
}

export interface Draw {
  id: string;
  numbers: number[];
  month: string;
  status: "pending" | "completed";
  jackpot_rollover: number;
  created_at: string;
}

export interface Winner {
  id: string;
  draw_id: string;
  user_id: string;
  match_count: 3 | 4 | 5;
  prize_amount: number;
  status: WinnerStatus;
  proof_image_url: string | null;
  created_at: string;
}
