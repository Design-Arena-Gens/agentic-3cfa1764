import { NextResponse } from 'next/server';
import { createNotification, listNotifications, markNotificationRead } from '@/lib/repository';

export async function GET() {
  try {
    const notifications = listNotifications(20);
    return NextResponse.json({ notifications });
  } catch (error) {
    console.error('Failed to list notifications', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const id = createNotification({
      project_id: body.project_id ? Number(body.project_id) : null,
      title: body.title,
      body: body.body ?? null,
      severity: body.severity ?? 'info',
    });
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    console.error('Failed to create notification', error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'invalid_payload' }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const ids: number[] = body.ids ?? [];
    ids.forEach((id) => markNotificationRead(Number(id)));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to mark notifications', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}
