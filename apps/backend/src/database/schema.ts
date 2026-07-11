import { pgTable, uuid, text, numeric, timestamp, date, integer, jsonb, index } from 'drizzle-orm/pg-core';

export const agencies = pgTable('agencies', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull()
});

export const accounts = pgTable('accounts', {
  id: uuid('id').defaultRandom().primaryKey(),
  agencyId: uuid('agency_id').references(() => agencies.id, { onDelete: 'cascade' }).notNull(),
  sellerId: text('seller_id').notNull(),
  marketplaceId: text('marketplace_id').notNull(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull()
}, (table) => ({
  sellerMarketIndex: index('seller_market_idx').on(table.sellerId, table.marketplaceId)
}));

export const dailyMetrics = pgTable('daily_metrics', {
  id: uuid('id').defaultRandom().primaryKey(),
  accountId: uuid('account_id').references(() => accounts.id, { onDelete: 'cascade' }).notNull(),
  date: date('date').notNull(),
  asin: text('asin').notNull(),
  sessions: integer('sessions').default(0).notNull(),
  pageViews: integer('page_views').default(0).notNull(),
  buyBoxPercentage: numeric('buy_box_percentage', { precision: 5, scale: 2 }).default('0.00').notNull(),
  unitsOrdered: integer('units_ordered').default(0).notNull(),
  orderedProductSales: numeric('ordered_product_sales', { precision: 12, scale: 2 }).default('0.00').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull()
}, (table) => ({
  accountDateAsinIndex: index('account_date_asin_idx').on(table.accountId, table.date, table.asin)
}));

export const auditRecords = pgTable('audit_records', {
  id: uuid('id').defaultRandom().primaryKey(),
  accountId: uuid('account_id').references(() => accounts.id, { onDelete: 'cascade' }).notNull(),
  auditType: text('audit_type').notNull(), // 'LISTING' | 'PPC' | 'INVENTORY'
  rawStateSnapshot: jsonb('raw_state_snapshot').notNull(),
  aiInsightsOutput: jsonb('ai_insights_output'),
  createdAt: timestamp('created_at').defaultNow().notNull()
});
