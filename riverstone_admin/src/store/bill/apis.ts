import { baseUrl } from "../app/apis";

export const loadBillsUrl = `${baseUrl}/billings/:company_id/resource-billings/:resource_category_id`;
export const cummulateBillUrl = `${baseUrl}/billings/:company_id/bill-accumulate`;
export const paymentIntentUrl = `${baseUrl}/payments/gp/resource-cumulative`;
export const confirmPaymentUrl = `${baseUrl}/payments/gp/finalize`;
export const loadWalletHistoryUrl = `${baseUrl}/wallets/tx`;
export const walletIntentUrl = `${baseUrl}/payments/gp/intent`;
export const addBillUrl = `${baseUrl}/billings/:company_id/new-billing/:resource_category_id`;
