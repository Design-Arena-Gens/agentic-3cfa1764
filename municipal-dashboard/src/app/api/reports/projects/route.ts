import { NextResponse } from 'next/server';
import { listProjects } from '@/lib/repository';

export async function GET() {
  try {
    const projects = listProjects();
    const headers = [
      'CODE',
      'NAME',
      'CATEGORY',
      'BUDGET',
      'SPENT',
      'STATUS',
      'PROGRESS',
      'PRIORITY',
      'START_DATE',
      'END_DATE',
    ];
    const rows = projects.map((p) =>
      [
        p.code,
        p.name,
        p.category ?? '',
        p.budget.toString(),
        p.spent.toString(),
        p.status,
        p.progress.toString(),
        p.priority,
        p.start_date ?? '',
        p.end_date ?? '',
      ].join(','),
    );
    const csv = [headers.join(','), ...rows].join('\n');
    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="projects-report.csv"`,
      },
    });
  } catch (error) {
    console.error('Failed to export projects report', error);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}
