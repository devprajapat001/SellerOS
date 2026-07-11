export interface BasePayload {
  sellerId: string;
  marketplaceId: string;
  timestamp: string;
}

export interface DailyPerformancePayload extends BasePayload {
  date: string;
  orderedProductSales: number;
  unitsOrdered: number;
  totalOrderItems: number;
}

export interface BusinessReportData {
  date: string;
  asin: string;
  title: string;
  sessions: number;
  pageViews: number;
  buyBoxPercentage: number;
  unitsOrdered: number;
  orderedProductSales: number;
}

export interface PPCPerformanceData {
  campaignId: string;
  campaignName: string;
  impressions: number;
  clicks: number;
  spend: number;
  sales: number;
  orders: number;
}

export interface InventoryStatusData {
  asin: string;
  sku: string;
  fnsku: string;
  afnInboundWorkingQuantity: number;
  afnInboundReceivingQuantity: number;
  afnFulfillableQuantity: number;
  afnUnsellableQuantity: number;
  afnReservedQuantity: number;
}
