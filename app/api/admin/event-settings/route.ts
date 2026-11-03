import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  isAdminAuthenticated,
  unauthorizedAdminResponse
} from "@/lib/admin-auth";
import {
  getEventDate,
  updateEventDate
} from "@/lib/event-settings";
import { parseEventDate } from "@/lib/event-date";

type EventSettingsBody = {
  eventDate?: unknown;
};

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!isAdminAuthenticated(request)) {
    return unauthorizedAdminResponse();
  }

  return NextResponse.json({
    success: true,
    eventDate: await getEventDate()
  });
}

export async function PATCH(request: NextRequest) {
  if (!isAdminAuthenticated(request)) {
    return unauthorizedAdminResponse();
  }

  try {
    const body = (await request.json()) as EventSettingsBody;
    const eventDate = parseEventDate(body.eventDate);

    if (!eventDate) {
      return NextResponse.json(
        {
          success: false,
          message: "Ingres\u00e1 una fecha v\u00e1lida."
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      eventDate: await updateEventDate(eventDate),
      message: "Fecha actualizada correctamente."
    });
  } catch (error) {
    console.error(
      "Error actualizando la fecha del evento.",
      error instanceof Error ? error.message : "Error desconocido"
    );

    return NextResponse.json(
      { success: false, message: "No se pudo actualizar la fecha." },
      { status: 500 }
    );
  }
}
