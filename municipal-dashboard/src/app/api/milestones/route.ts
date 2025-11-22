import { NextResponse } from 'next/server';
import { createMilestone, listMilestones } from '@/lib/repository';
import { milestoneSchema } from '@/lib/validation';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');
    const milestones = projectId ? listMilestones(Number(projectId)) : listMilestones();
    return NextResponse.json({ milestones });
  } catch (error) {
    console.error('Failed to list milestones', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = milestoneSchema.parse({
      ...body,
      project_id: Number(body.project_id),
      completed: Number(body.completed ?? 0),
    });
    const record = {
      ...parsed,
      description: parsed.description ?? null,
      due_date: parsed.due_date ?? null,
    };
    const id = createMilestone(record);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    console.error('Failed to create milestone', error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'invalid_payload' }, { status: 400 });
  }
}
