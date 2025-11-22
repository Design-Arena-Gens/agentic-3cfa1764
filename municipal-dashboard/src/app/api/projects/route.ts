import { NextResponse } from 'next/server';
import {
  createProject,
  ensureMunicipality,
  getDashboardSummary,
  listProjects,
} from '@/lib/repository';
import { projectSchema } from '@/lib/validation';

export async function GET() {
  try {
    const projects = listProjects();
    const summary = getDashboardSummary();
    return NextResponse.json({ projects, summary });
  } catch (error) {
    console.error('Failed to list projects', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const municipalityName = body.municipality_name as string | undefined;
    let municipalityId = body.municipality_id as number | null | undefined;

    if (!municipalityId && municipalityName) {
      const municipality = ensureMunicipality(municipalityName);
      municipalityId = municipality?.id ?? null;
    }

    const parsed = projectSchema.parse({
      ...body,
      municipality_id: municipalityId ?? null,
      budget: Number(body.budget ?? 0),
      spent: Number(body.spent ?? 0),
      progress: Number(body.progress ?? 0),
    });

    const record = {
      ...parsed,
      municipality_id: parsed.municipality_id ?? null,
      description: parsed.description ?? null,
      category: parsed.category ?? null,
      start_date: parsed.start_date ?? null,
      end_date: parsed.end_date ?? null,
    };

    const id = createProject(record);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    console.error('Failed to create project', error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'invalid_payload' }, { status: 400 });
  }
}
