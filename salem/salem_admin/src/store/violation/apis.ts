import { baseUrl } from "../app/apis";

export const loadViolationUrl = `${baseUrl}/violations/`;
export const addVIolationUrl = `${baseUrl}/violations/ed9c92bc-b711-41c0-a32a-cb8dc8c95437`;
export const updateViolationUrl = `${baseUrl}/violations/:controller_id/details/:violation_id`;
export const violationAttachmentUrl = `${baseUrl}/violations/:violation_id/attachements`;
export const loadViolationAttachesUrl = `${baseUrl}/violations/:violation_id/attachements`;
