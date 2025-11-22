import { DashboardShell } from '@/components/dashboard/DashboardShell';
import {
  getDashboardSummary,
  listAllAssignments,
  listMilestones,
  listNotifications,
  listPhases,
  listProjects,
  listResources,
} from '@/lib/repository';
import { seedDemoData } from '@/lib/seed';

export default async function Home() {
  await seedDemoData();

  const summary = getDashboardSummary();
  const projects = listProjects();
  const resources = listResources();
  const milestones = listMilestones();
  const notifications = listNotifications();
  const assignments = listAllAssignments();
  const phases = listPhases();

  return (
    <DashboardShell
      initialSummary={summary}
      initialProjects={projects}
      initialResources={resources}
      initialMilestones={milestones}
      initialNotifications={notifications}
      initialAssignments={assignments}
      initialPhases={phases}
    />
  );
}
