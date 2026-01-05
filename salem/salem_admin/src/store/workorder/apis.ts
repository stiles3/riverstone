import { baseUrl } from "../app/apis";

export const loadWorkStatusUrl = `${baseUrl}/workorders/:company_id/status`;
export const loadWorkTypeUrl = `${baseUrl}/workorders/:company_id/types`;
export const addWorkOrderUrl = `${baseUrl}/workorders/`;
export const updateWorkOrderUrl = `${baseUrl}/workorders/:company_id/:work_order_id`;

export const addWorkAttachesUrl = `${baseUrl}/workorders/:company_id/:work_order_id/attachements`;
export const addWorkCommentUrl = `${baseUrl}/workorders/:company_id/:work_order_id/comments`;
