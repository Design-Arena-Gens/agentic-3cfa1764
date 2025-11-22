import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { deletePhase, updatePhase } from '@/lib/repository';
import { phaseSchema } from '@/lib/validation';

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id: paramId } = await context.params;
    const id = Number(paramId);
    const body = await request.json();
    const parsed = phaseSchema.partial().parse({
      ...body,
      progress: body.progress !== undefined ? Number(body.progress) : undefined,
      project_id: body.project_id !== undefined ? Number(body.project_id) : undefined,
    });
    const payload = {
      ...parsed,
      ...(parsed.description !== undefined ? { description: parsed.description ?? null } : {}),
      ...(parsed.start_date !== undefined ? { start_date: parsed.start_date ?? null } : {}),
      ...(parsed.end_date !== undefined ? { end_date: parsed.end_date ?? null } : {}),
    };
    updatePhase(id, payload);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to update phase', error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'invalid_payload' }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const { id: paramId } = await context.params;
    const id = Number(paramId);
    deletePhase(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to delete phase', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}
