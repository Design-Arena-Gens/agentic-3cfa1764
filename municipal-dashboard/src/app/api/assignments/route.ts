import { NextResponse } from 'next/server';
import { assignResource, listAssignments } from '@/lib/repository';
import { assignmentSchema } from '@/lib/validation';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');
    if (!projectId) {
      return NextResponse.json({ error: 'project_required' }, { status: 400 });
    }
    const assignments = listAssignments(Number(projectId));
    return NextResponse.json({ assignments });
  } catch (error) {
    console.error('Failed to list assignments', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = assignmentSchema.parse({
      ...body,
      project_id: Number(body.project_id),
      resource_id: Number(body.resource_id),
      allocation_percentage: Number(body.allocation_percentage ?? 0),
    });
    assignResource({
      ...parsed,
      assignment_role: parsed.assignment_role ?? null,
      start_date: parsed.start_date ?? null,
      end_date: parsed.end_date ?? null,
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error('Failed to assign resource', error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'invalid_payload' }, { status: 400 });
  }
}
