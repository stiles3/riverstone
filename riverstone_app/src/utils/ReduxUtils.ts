export const editedUpdate = (obj: any, payload: any, extraField = null) => {
  const newObj = obj ? [...obj] : [];

  const updated = extraField
    ? [payload, ...deleteFromState(newObj, payload[extraField].id, extraField)]
    : [payload, ...deleteFromState(newObj, payload.id, extraField)];

  return updated;
};
export const editedUpdate2 = (obj: any, payload: any, extraField = null) => {
  const newObj = obj ? [...obj] : [];

  const updated = extraField
    ? [payload, ...deleteFromState(newObj, payload[extraField].id, extraField)]
    : [payload, ...deleteFromState(newObj, payload.id, extraField)];

  return updated;
};

export const created = (obj: any, payload: any) => {
  const newObj = obj ? [...obj] : [];
  return [payload, ...newObj];
};

export const deleteFromState = (obj: any, objId: any, extraField = null) => {
  const newObj = obj ? [...obj] : [];
  return newObj.filter((obj) => {
    if (extraField) {
      return obj[extraField].id !== objId;
    }
    return obj.id !== objId;
  });
};

export const editPaginated = (obj: any, payload: any) => {
  const newObj = obj ? { ...obj } : { result: [] };
  const results = editedUpdate(newObj["result"], payload);
  newObj["result"] = results;
  newObj["count"] = results.length;
  return newObj;
};

export const createPaginated = (obj: any, payload: any) => {
  const newObj = obj ? { ...obj } : { result: [] };
  const results = created(newObj["result"], payload);
  newObj["result"] = results;
  newObj["count"] = results.length;
  return newObj;
};

export const deletePaginated = (obj: any, payload: any) => {
  const newObj = obj ? { ...obj } : { result: [] };
  const results = deleteFromState(newObj["result"], payload);
  newObj["result"] = results;
  newObj["count"] = results.length;
  return newObj;
};
