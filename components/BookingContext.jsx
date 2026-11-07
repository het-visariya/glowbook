"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { getServiceById } from "@/data/services";

const BookingContext = createContext(null);

/**
 * Holds the services the visitor has picked, so a "Book" button anywhere on
 * the page can pre-select a service and jump to the booking section.
 * The booking form reads and writes the same state.
 */
export function BookingProvider({ children }) {
  const [selectedIds, setSelectedIds] = useState([]);

  const toggleService = useCallback((id) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }, []);

  const selectService = useCallback((id) => {
    setSelectedIds((current) => (current.includes(id) ? current : [...current, id]));
  }, []);

  const clearServices = useCallback(() => setSelectedIds([]), []);

  const value = useMemo(() => {
    const services = selectedIds.map(getServiceById).filter(Boolean);
    return {
      selectedIds,
      services,
      toggleService,
      selectService,
      clearServices,
      totalPrice: services.reduce((sum, service) => sum + (service.price || 0), 0),
      totalDuration: services.reduce((sum, service) => sum + (service.duration || 0), 0),
      hasFromPricing: services.some((service) => service.priceFrom),
    };
  }, [selectedIds, toggleService, selectService, clearServices]);

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used inside a BookingProvider");
  }
  return context;
}

export default BookingProvider;
