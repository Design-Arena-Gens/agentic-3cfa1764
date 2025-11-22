import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { deleteResource, updateResource } from '@/lib/repository';
import { resourceSchema } from '@/lib/validation';

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id: paramId } = await context.params;
    const id = Number(paramId);
    const body = await request.json();
    const parsed = resourceSchema.partial().parse(body);
    const payload = {
      ...parsed,
      ...(parsed.role !== undefined ? { role: parsed.role ?? null } : {}),
      ...(parsed.specialization !== undefined ? { specialization: parsed.specialization ?? null } : {}),
      ...(parsed.contact_email !== undefined ? { contact_email: parsed.contact_email ?? null } : {}),
      ...(parsed.contact_phone !== undefined ? { contact_phone: parsed.contact_phone ?? null } : {}),
    };
    updateResource(id, payload);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to update resource', error);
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
    deleteResource(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to delete resource', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}
