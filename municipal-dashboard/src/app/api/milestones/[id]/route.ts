import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { deleteMilestone, updateMilestone } from '@/lib/repository';
import { milestoneSchema } from '@/lib/validation';

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id: paramId } = await context.params;
    const id = Number(paramId);
    const body = await request.json();
    const parsed = milestoneSchema.partial().parse({
      ...body,
      project_id: body.project_id !== undefined ? Number(body.project_id) : undefined,
      completed: body.completed !== undefined ? Number(body.completed) : undefined,
    });
    const payload = {
      ...parsed,
      ...(parsed.description !== undefined ? { description: parsed.description ?? null } : {}),
      ...(parsed.due_date !== undefined ? { due_date: parsed.due_date ?? null } : {}),
      ...(parsed.project_id !== undefined ? { project_id: parsed.project_id } : {}),
      ...(parsed.completed !== undefined ? { completed: parsed.completed } : {}),
    };
    updateMilestone(id, payload);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to update milestone', error);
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
    deleteMilestone(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to delete milestone', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}
