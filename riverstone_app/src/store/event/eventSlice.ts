import { createSlice } from "@reduxjs/toolkit";
import {
  formatEvents,
  filterVendorCheckin,
  getPendingEvents,
} from "../../utils/Helpers";

export interface eventState {
  loading: boolean;
  failed: any;
  events: any;
  sortedEvents: any;
  guests: any;
  attaches: any;
  eventTypes: any;
  vendorCheckins: any;
  vendorCheckin: any;
  pendingEvents: any;
  vendors: any;
  vendor: any;
  categories: any;
}

const initialState: eventState = {
  loading: false,
  failed: null,
  events: [],
  sortedEvents: [],
  guests: [],
  attaches: [],
  eventTypes: [],
  vendorCheckins: [],
  vendorCheckin: null,
  pendingEvents: 0,
  vendors: null,
  vendor: null,
  categories: null,
};

const eventSlice = createSlice({
  name: "event",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    eventLoaded: (state, action) => {
      let x = action.payload.results;
      state.events = x;
      state.sortedEvents = formatEvents(x);
      state.vendorCheckins = filterVendorCheckin(x);
      state.pendingEvents = getPendingEvents(x);
      state.loading = false;
    },
    eventsAdded: (state, action) => {
      let x = [...state.events, action.payload];
      state.loading = false;
      state.events = x;
      state.vendorCheckins = filterVendorCheckin(x);
      state.sortedEvents = formatEvents(x);
    },
    eventsGuestLoaded: (state, action) => {
      state.loading = false;
      state.guests = action.payload.results;
    },
    eventGuestAdded: (state, action) => {
      state.loading = false;
      state.guests = [...state.guests, action.payload];
    },
    eventAttachLoaded: (state, action) => {
      state.loading = false;
      state.attaches = action.payload.results;
    },
    eventAttachAdded: (state, action) => {
      state.loading = false;
      state.attaches = [...state.attaches, action.payload];
    },
    eventTypesLoaded: (state, action) => {
      state.loading = false;
      state.eventTypes = action.payload.results;
    },
    vendorCheckinSelect: (state, action) => {
      state.vendorCheckin = action.payload;
    },
    vendorsLoaded: (state, action) => {
      state.vendors = action.payload;
      state.loading = false;
    },
    vendorSelect: (state, action) => {
      state.vendor = action.payload;
    },
    categoriesLoaded: (state, action) => {
      state.loading = false;
      state.categories = action.payload;
    },
  },
});

export const {
  loading,
  failed,
  eventLoaded,
  eventGuestAdded,
  eventsAdded,
  eventTypesLoaded,
  eventAttachAdded,
  eventAttachLoaded,
  eventsGuestLoaded,
  vendorCheckinSelect,
  vendorsLoaded,
  vendorSelect,
  categoriesLoaded,
} = eventSlice.actions;

export default eventSlice.reducer;
