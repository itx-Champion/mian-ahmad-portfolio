export type ToolCall = { tool: string; ms: number; ok: boolean };

export type Recall = {
  title: string; date: string; hazard: string | null; remedy: string | null; options: string[];
  soldAt: string | null; contact: string | null; url: string | null; source: string;
};

/** "recalled": the notice names the model or barcode. "maybe": only the words match, so the label decides. */
export type RecallCheck = { state: "recalled" | "maybe"; recall: Recall } | { state: "none" | "unchecked"; recall?: undefined };

export type GuardItem = RecallCheck & {
  id: number; name: string; line: string; price: number | null;
  status: "open" | "closed" | "ask" | "unknown";
  deadline: string | null; daysLeft: number | null;
  /** The real date can be later, because the shop counts from delivery. */
  earliest: boolean;
  /** The last day comes from the store's holiday rule, not from the quoted number of days. */
  holiday: boolean;
  fee: string | null; conditions: string[]; quote: string | null; sourceUrl: string | null; readOn: string | null; notes: string[];
};

export type GuardResult = {
  store: { id: string; name: string } | null; country: string | null; currency: string | null;
  purchaseDate: string | null; deliveryDate: string | null; channel: "online" | "in_store"; orderNumber: string | null;
  items: GuardItem[]; openTotal: number;
  priceDrop: { until: string | null; days: number | null } | null;
  missing: "items" | "store" | "date" | "rules" | null;
  calls: ToolCall[];
};

export type GuardMessage = {
  kind: "return" | "price"; amount: number | null; currency: string | null; deadline: string | null; action: string | null;
  url: string | null; phone: string | null; inStore: string | null; subject: string | null; body: string | null; calls: ToolCall[];
};
