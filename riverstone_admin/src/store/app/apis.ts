export const baseUrl = "https://app.riverstone2.condos/estmgt/api/v1";

export const loadDirectoryUrl = `${baseUrl}/resources/owners/`;
export const getAgingReportUrl = `${baseUrl}/billings/:company/summary-report/:category`;
export const loadAgingUrl = `${baseUrl}/billings/:company/ageing-report/:category`;

export const getWalletBalanceUrl = `${baseUrl}/resources/owners/:category?account_number=`;
