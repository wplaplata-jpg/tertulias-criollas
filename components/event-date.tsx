"use client";

import { useEffect, useState } from "react";

import {
  DEFAULT_EVENT_DATE,
  formatEventDateLabel
} from "@/lib/event-date";

type EventDateProps = {
  variant: "home" | "reservation";
};

type EventSettingsResponse = {
  eventDate?: string;
};

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function EventDate({ variant }: EventDateProps) {
  const [eventDate, setEventDate] = useState(DEFAULT_EVENT_DATE);

  useEffect(() => {
    async function loadEventDate() {
      try {
        const response = await fetch("/api/event-settings", {
          cache: "no-store"
        });
        const data = (await response.json()) as EventSettingsResponse;

        if (response.ok && data.eventDate) {
          setEventDate(data.eventDate);
        }
      } catch {
        // Keep the fallback date if the endpoint is temporarily unavailable.
      }
    }

    void loadEventDate();
  }, []);

  const spanishDate = formatEventDateLabel(eventDate, "es-AR");
  const englishDate = formatEventDateLabel(eventDate, "en-US");
  const spanishText =
    variant === "home"
      ? `Pr\u00f3xima fecha: ${spanishDate}`
      : `${capitalize(spanishDate)} \u00b7 18:00 hs`;
  const englishText =
    variant === "home"
      ? `Next date: ${englishDate}`
      : `${englishDate} \u00b7 6:00 PM`;

  return (
    <span
      data-event-date-es={spanishText}
      data-event-date-en={englishText}
      data-no-translate
    >
      {spanishText}
    </span>
  );
}
