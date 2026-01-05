import { baseUrl } from "../app/apis";

export const loadDocsFolderUrl = `${baseUrl}/docs/folder-resource/`;
export const loadFolderFilesUrl = `${baseUrl}/docs/`;
export const addFolderUrl = `${baseUrl}/docs/new-folder`;
export const addFilesUrl = `${baseUrl}/docs/create-docs`;
export const editFilesUrl = `${baseUrl}/docs/:controller_id/:folder_id/details/:document_id`;
