
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import initialEvents from "../data/events";

const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState(() => {
    try {
      const savedEvents = localStorage.getItem("eventease_events");

      return savedEvents
        ? JSON.parse(savedEvents)
        : initialEvents;
    } catch {
      return initialEvents;
    }
  });

  useEffect(() => {
    localStorage.setItem("eventease_events", JSON.stringify(events));
  }, [events]);

  // Add event
  const addEvent = (newEvent) => {
    setEvents((previousEvents) => [
      ...previousEvents,
      newEvent,
    ]);
  };

  // Delete event
  const deleteEvent = (id) => {
    setEvents((previousEvents) =>
      previousEvents.filter((event) => event.id !== id)
    );
  };

  // Update event
  const updateEvent = (id, updatedData) => {
    setEvents((previousEvents) =>
      previousEvents.map((event) =>
        event.id === id
          ? { ...event, ...updatedData }
          : event
      )
    );
  };

  return (
    <EventContext.Provider
      value={{
        events,
        addEvent,
        deleteEvent,
        updateEvent,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  return useContext(EventContext);
};
