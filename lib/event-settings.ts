import { prisma } from "@/lib/prisma";
import {
  DEFAULT_EVENT_DATE,
  serializeEventDate
} from "@/lib/event-date";

const EVENT_SETTINGS_ID = "main";

export async function getEventDate() {
  try {
    const settings = await prisma.eventSettings.findUnique({
      where: {
        id: EVENT_SETTINGS_ID
      },
      select: {
        eventDate: true
      }
    });

    return settings
      ? serializeEventDate(settings.eventDate)
      : DEFAULT_EVENT_DATE;
  } catch (error) {
    console.error(
      "No se pudo leer la fecha del evento. Se usar\u00e1 la fecha de respaldo.",
      error instanceof Error ? error.message : "Error desconocido"
    );

    return DEFAULT_EVENT_DATE;
  }
}

export async function updateEventDate(eventDate: Date) {
  const settings = await prisma.eventSettings.upsert({
    where: {
      id: EVENT_SETTINGS_ID
    },
    update: {
      eventDate
    },
    create: {
      id: EVENT_SETTINGS_ID,
      eventDate
    },
    select: {
      eventDate: true
    }
  });

  return serializeEventDate(settings.eventDate);
}
