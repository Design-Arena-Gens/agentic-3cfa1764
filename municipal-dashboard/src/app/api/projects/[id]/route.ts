import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import {
  deleteProject,
  getProject,
  listAssignments,
  listMilestones,
  listPhases,
  updateProject,
} from '@/lib/repository';
import { projectSchema } from '@/lib/validation';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id: paramId } = await context.params;
    const id = Number(paramId);
    const project = getProject(id);
    if (!project) {
      return NextResponse.json({ error: 'not_found' }, { status: 404 });
    }
    const phases = listPhases(id);
    const assignments = listAssignments(id);
    const milestones = listMilestones(id);
    return NextResponse.json({ project, phases, assignments, milestones });
  } catch (error) {
    console.error('Failed to get project', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id: paramId } = await context.params;
    const id = Number(paramId);
    const existing = getProject(id);
    if (!existing) {
      return NextResponse.json({ error: 'not_found' }, { status: 404 });
    }
    const body = await request.json();
    const parsed = projectSchema.partial().parse({
      ...body,
      budget: body.budget !== undefined ? Number(body.budget) : undefined,
      spent: body.spent !== undefined ? Number(body.spent) : undefined,
      progress: body.progress !== undefined ? Number(body.progress) : undefined,
    });
    const payload = {
      ...parsed,
      ...(parsed.municipality_id !== undefined
        ? { municipality_id: parsed.municipality_id ?? null }
        : {}),
      ...(parsed.description !== undefined ? { description: parsed.description ?? null } : {}),
      ...(parsed.category !== undefined ? { category: parsed.category ?? null } : {}),
      ...(parsed.start_date !== undefined ? { start_date: parsed.start_date ?? null } : {}),
      ...(parsed.end_date !== undefined ? { end_date: parsed.end_date ?? null } : {}),
    };
    updateProject(id, payload);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to update project', error);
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
    deleteProject(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to delete project', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}
