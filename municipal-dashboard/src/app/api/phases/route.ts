import { NextResponse } from 'next/server';
import { createPhase, listPhases } from '@/lib/repository';
import { phaseSchema } from '@/lib/validation';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');
    const phases = projectId ? listPhases(Number(projectId)) : listPhases();
    return NextResponse.json({ phases });
  } catch (error) {
    console.error('Failed to list phases', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = phaseSchema.parse({
      ...body,
      project_id: Number(body.project_id),
      progress: Number(body.progress ?? 0),
    });
    const record = {
      ...parsed,
      description: parsed.description ?? null,
      start_date: parsed.start_date ?? null,
      end_date: parsed.end_date ?? null,
    };
    const id = createPhase(record);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    console.error('Failed to create phase', error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'invalid_payload' }, { status: 400 });
  }
}
