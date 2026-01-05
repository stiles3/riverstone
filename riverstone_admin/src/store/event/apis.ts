import { baseUrl } from "../app/apis";

export const loadEventsUrl = `${baseUrl}/events/`;
export const loadEventTypesUrl = `${baseUrl}/events/etypes`;
export const addEventsUrl = `${baseUrl}/events/new-event`;
export const addEventGuestUrl = `${baseUrl}/events/guests/`;
export const eventAttachmentsUrl = `${baseUrl}/events/:events/attachements`;

export const loadVendorsUrl = `${baseUrl}/vendors/`;
export const loadVendorCategoriesUrl = `${baseUrl}/vendors/categories?limit=150`;
