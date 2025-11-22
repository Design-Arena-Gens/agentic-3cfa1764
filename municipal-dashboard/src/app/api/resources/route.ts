import { NextResponse } from 'next/server';
import { createResource, listResources } from '@/lib/repository';
import { resourceSchema } from '@/lib/validation';

export async function GET() {
  try {
    const resources = listResources();
    return NextResponse.json({ resources });
  } catch (error) {
    console.error('Failed to list resources', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = resourceSchema.parse(body);
    const record = {
      ...parsed,
      role: parsed.role ?? null,
      specialization: parsed.specialization ?? null,
      contact_email: parsed.contact_email ?? null,
      contact_phone: parsed.contact_phone ?? null,
    };
    const id = createResource(record);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    console.error('Failed to create resource', error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'invalid_payload' }, { status: 400 });
  }
}
