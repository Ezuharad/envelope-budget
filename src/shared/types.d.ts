// The shape of data.json, and of what passes between the page and the
// Scriptable side. Only for the type checker (npm run typecheck); the build
// ignores this file. Use in JavaScript with JSDoc, e.g.
//   /** @type {import("../shared/types").Data} */
//
// Old files must keep loading, so fields added after the first version are
// optional here and filled in by page/data.js.

/** Money is always whole cents (1234 = $12.34). */
export type Cents = number;
/** Milliseconds since 1970 (Date.now()). */
export type Timestamp = number;
/** A day as "YYYY-MM-DD". */
export type DayString = string;

export type Color = "blue" | "green" | "orange" | "purple" | "pink" | "teal" | "yellow" | "indigo" | "brown" | "mint" | "red" | "gray";

export interface Envelope {
  id: string;
  name: string;
  /** Monthly budget from now on; past months use Data.budgets. */
  budget: Cents;
  color?: Color;
  /** Deleted envelopes stay so old expenses keep their envelope. */
  deleted?: boolean;
  /** false: doesn't track the even pace (never orange; due up front on the Line chart). Absent = tracks it. */
  pace?: boolean;
  /** A saving envelope: "YYYY-MM", the month it started keeping what's left from month to month. Absent = an everyday envelope. */
  keep?: string;
  /** A saving envelope's target, in cents. */
  goal?: Cents;
}

export interface Expense {
  id: string;
  /** Envelope id. */
  env: string;
  /** Negative = a refund. */
  cents: Cents;
  title?: string;
  note?: string;
  ts: Timestamp;
  /** Imported from Plaid: the transaction id, and the amount Plaid gave. */
  plaidId?: string;
  plaidCents?: Cents;
  /** From a charge that hasn't posted yet. */
  pending?: boolean;
}

/** Money moved between envelopes; only changes that month's budgets. */
export interface Move {
  id: string;
  from: string;
  to: string;
  cents: Cents;
  note?: string;
  ts: Timestamp;
}

/** An account's balances from Plaid, in cents (as of the bank's last update, a few times a day). */
export interface AccountBalance {
  /** Credit cards: what's owed. Bank accounts: the balance. */
  current: Cents | null;
  available: Cents | null;
  /** Credit cards' credit limit. */
  limit: Cents | null;
}

export interface Account {
  name: string;
  mask?: string;
  /** Plaid's account type: "credit", "depository", "loan", "investment", … */
  type?: string;
  bal?: AccountBalance;
  /** false = left out of the Accounts tab's totals (absent = counted). */
  total?: boolean;
  /** A name you gave it, shown instead of the bank's name for it. */
  nick?: string;
  /** Hidden from the Accounts sub-tab and its totals (Banks still lists it). Its charges still import (unless noImport). */
  hidden?: boolean;
  /** Its new charges aren't imported (its balance still is). */
  noImport?: boolean;
}

export interface PlaidError {
  error_code: string;
  error_message?: string;
}

/** A connected bank (a Plaid "item"). Its access token is in the Keychain. */
export interface BankItem {
  item_id: string;
  name: string;
  /** Plaid's id for the bank (connections from 2.10 on), to spot connecting it twice. */
  institution_id?: string;
  /** Charges dated before this aren't imported. */
  since: DayString;
  /** Where the next sync carries on from. */
  cursor: string;
  accounts: Record<string, Account>;
  lastSync: Timestamp;
  error: PlaidError | null;
  /** Files before 2.12: the whole bank not imported from (moved to its accounts' noImport on load).
   * Still set on a connection with no accounts yet whose new accounts shouldn't import. */
  disabled?: boolean;
}

/** An imported charge waiting in the Inbox (positive cents = money spent). */
export interface Charge {
  id: string;
  item_id: string;
  account_id: string;
  merchant: string;
  cents: Cents;
  date: DayString;
  pending?: boolean;
}

/** How often a subscription is charged. */
export type Every = "week" | "month" | "year";
export interface Subs {
  /** Picked in the Ledger: charges from this merchant (merchantKey) at about this price. */
  added: { id: string; key: string; name: string; cents: number; every: Every }[];
  /** Not subscriptions: never found again for this merchant at about this price. */
  dismissed: { key: string; cents: number }[];
}

export interface Bank {
  items: BankItem[];
  inbox: Charge[];
  /** Transaction ids that syncs must never bring back (deleted or trashed). */
  ignored: string[];
  /** Remembered merchants: merchantKey → envelope id, or "trash". */
  rules: Record<string, string>;
  /** merchantKey → the merchant's name as shown. */
  ruleNames: Record<string, string>;
  /** merchantKey → the merchant's logo URL, from synced transactions. */
  logos?: Record<string, string>;
  /** The Accounts sub-tab's order, as "itemId:accountId" (others after, in the bank's order). */
  acctOrder?: string[];
  /** Subscriptions added by hand and swiped away (see shared/subs.js; from 2.16). */
  subs?: Subs;
  /** Files from 1.2–1.5 only: moved to Data.trash on load. */
  trash?: (Charge & { trashedAt: Timestamp })[];
}

/**
 * A charge, an expense or a move, where code tells them apart by itself (by
 * a `type`, or where it came from): any of their fields may be there.
 */
export type AnyItem = Partial<Charge> & Partial<Expense> & Partial<Move> & { id: string; cents: Cents };

export interface TrashEntry {
  type: "charge" | "expense" | "move";
  /** A Charge, Expense or Move, as `type` says. */
  item: AnyItem;
  trashedAt: Timestamp;
}

export type PayApp = "venmo" | "cashapp" | "paypal";

export interface Settings {
  /** Absent = bars and amounts show what's left. */
  bars?: "spent" | "left";
  pay?: { use: PayApp | null; names: Partial<Record<PayApp, string>> };
  /** Credit cards turn orange from this share of their limit, in percent; 0 = never. Absent = 30. */
  cardWarn?: number;
  /** false = Show Cents off: tabs and widgets show whole dollars (sheets still show cents). Absent = on. */
  cents?: false;
  /** "day" = calendar dots are sized to fit each day on its own; absent = one scale for the whole month. */
  calDots?: "day";
}

export interface Data {
  version?: number;
  /** In display order. */
  envelopes: Envelope[];
  expenses: Expense[];
  moves?: Move[];
  /** "YYYY-MM" → envelope id → that month's budget (a snapshot). */
  budgets: Record<string, Record<string, Cents>>;
  bank?: Bank;
  trash?: TrashEntry[];
  settings?: Settings;
}

/** Data after page/data.js has filled in the defaults. */
export interface LoadedData extends Data {
  moves: Move[];
  bank: Bank;
  trash: TrashEntry[];
  settings: Settings;
}

/** What the Scriptable side puts in the page (window.__boot). */
export interface Boot {
  data: Data;
  /** Currency symbol, e.g. "$". */
  cur: string;
  /** Gudget version shown in Settings. */
  ver: string;
  /** Build stamp shown under it, e.g. "57 · 3f9a2c1". */
  build: string;
}

/** A transaction as the Scriptable side passes it to the page after a sync. */
export interface SyncedTransaction {
  id: string;
  account_id: string;
  cents: Cents;
  date: DayString;
  merchant: string;
  pending: boolean;
  /** The pending transaction this posted one replaces. */
  pending_id: string | null;
  /** Plaid's category, "PRIMARY/DETAILED". */
  pfc: string;
  /** The merchant's logo (an https URL on Plaid's servers), if Plaid has one. */
  logo: string | null;
}

export interface SyncResult {
  item_id: string;
  added: SyncedTransaction[];
  modified: SyncedTransaction[];
  removed: string[];
  accounts: ({ account_id: string } & Account)[];
  next_cursor: string;
  /** Importing is off: only the accounts (with balances) came back. */
  balancesOnly?: boolean;
  /** `accounts` is every account of the connection (/accounts/get), not only those with charges in this sync. */
  complete?: boolean;
  /** Plaid's id for the bank, when the page asked for it (needInstitution). */
  institution_id?: string;
  error?: PlaidError;
}
