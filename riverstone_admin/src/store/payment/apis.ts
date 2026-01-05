import { baseUrl } from "../app/apis";

export const paymentIntentUrl = `${baseUrl}/payments/gp/resource-cumulative`;

export const offlinePaymentUrl = `${baseUrl}/payments/gp/offline`;
export const loadWalletTransactionUrl = `${baseUrl}/wallets/tx`;
export const loadPaymentTransactionUrl = `${baseUrl}/payments?company_id=`;
