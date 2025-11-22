'use client';

import { useEffect, useMemo, useState } from 'react';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { ProjectsTable } from '@/components/dashboard/ProjectsTable';
import { ProgressChart } from '@/components/dashboard/ProgressChart';
import { MilestonesList } from '@/components/dashboard/MilestonesList';
import { NotificationsPanel } from '@/components/dashboard/NotificationsPanel';
import { ResourceAssignments } from '@/components/dashboard/ResourceAssignments';
import { Modal } from '@/components/common/Modal';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { ProjectForm, ProjectFormValues } from '@/components/forms/ProjectForm';
import { PhaseForm, PhaseFormValues } from '@/components/forms/PhaseForm';
import { ResourceForm, ResourceFormValues } from '@/components/forms/ResourceForm';
import { MilestoneForm, MilestoneFormValues } from '@/components/forms/MilestoneForm';
import { AssignmentForm, AssignmentFormValues } from '@/components/forms/AssignmentForm';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  DashboardSummary,
  Milestone,
  Notification,
  Project,
  ProjectPhase,
  ProjectResource,
  Resource,
} from '@/lib/types';

interface DashboardShellProps {
  initialSummary: DashboardSummary;
  initialProjects: Project[];
  initialResources: Resource[];
  initialMilestones: Milestone[];
  initialNotifications: Notification[];
  initialAssignments: ProjectResource[];
  initialPhases: ProjectPhase[];
}

type PhasesMap = Record<number, ProjectPhase[]>;

const groupPhases = (phases: ProjectPhase[]): PhasesMap =>
  phases.reduce<PhasesMap>((acc, phase) => {
    acc[phase.project_id] = acc[phase.project_id] ? [...acc[phase.project_id], phase] : [phase];
    return acc;
  }, {});

const groupAssignmentsByResource = (assignments: ProjectResource[]) =>
  assignments.reduce<Record<number, ProjectResource[]>>((acc, assignment) => {
    const list = acc[assignment.resource_id] ?? [];
    list.push(assignment);
    acc[assignment.resource_id] = list;
    return acc;
  }, {});

export function DashboardShell({
  initialSummary,
  initialProjects,
  initialResources,
  initialMilestones,
  initialNotifications,
  initialAssignments,
  initialPhases,
}: DashboardShellProps) {
  const { t, dir } = useLanguage();

  const [summary, setSummary] = useState(initialSummary);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [resources, setResources] = useState<Resource[]>(initialResources);
  const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones);
  const [notifications] = useState<Notification[]>(initialNotifications);
  const [assignments, setAssignments] = useState<ProjectResource[]>(initialAssignments);
  const [phasesMap, setPhasesMap] = useState<PhasesMap>(groupPhases(initialPhases));

  const [selectedProject, setSelectedProject] = useState<Project | null>(
    initialProjects[0] ?? null,
  );

  const assignmentsByResource = useMemo(
    () => groupAssignmentsByResource(assignments),
    [assignments],
  );

  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [phaseModalOpen, setPhaseModalOpen] = useState(false);
  const [resourceModalOpen, setResourceModalOpen] = useState(false);
  const [milestoneModalOpen, setMilestoneModalOpen] = useState(false);
  const [assignmentModalOpen, setAssignmentModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const timeout = window.setTimeout(() => setFeedback(null), 4000);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  const refreshProjects = async (stayOnId?: number) => {
    const response = await fetch('/api/projects', { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    setSummary(data.summary);
    setProjects(data.projects);
    if (stayOnId) {
      const found = data.projects.find((project: Project) => project.id === stayOnId);
      setSelectedProject(found ?? data.projects[0] ?? null);
    } else {
      setSelectedProject(data.projects[0] ?? null);
    }
  };

  const refreshProjectDetails = async (projectId: number) => {
    const response = await fetch(`/api/projects/${projectId}`, { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    setPhasesMap((prev) => ({
      ...prev,
      [projectId]: data.phases,
    }));
    setAssignments((prev) => {
      const filtered = prev.filter((assignment) => assignment.project_id !== projectId);
      return [...filtered, ...data.assignments];
    });
    setMilestones((prev) => {
      const others = prev.filter((ms) => ms.project_id !== projectId);
      return [...others, ...data.milestones];
    });
    setSelectedProject(data.project);
  };

  const refreshResources = async () => {
    const response = await fetch('/api/resources', { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    setResources(data.resources);
  };

  const refreshMilestones = async () => {
    const response = await fetch('/api/milestones', { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    setMilestones(data.milestones);
  };

  const refreshAssignments = async (projectId: number) => {
    const response = await fetch(`/api/assignments?projectId=${projectId}`, {
      cache: 'no-store',
    });
    if (!response.ok) return;
    const data = await response.json();
    setAssignments((prev) => {
      const filtered = prev.filter((assignment) => assignment.project_id !== projectId);
      return [...filtered, ...data.assignments];
    });
  };

  const handleProjectSubmit = async (formValues: ProjectFormValues) => {
    const payload = {
      ...formValues,
      budget: Number(formValues.budget),
      spent: Number(formValues.spent),
      progress: Number(formValues.progress),
    };
    const response = editingProject
      ? await fetch(`/api/projects/${editingProject.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      : await fetch('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
    if (response.ok) {
      const data = await response.json().catch(() => ({}));
      setFeedback(editingProject ? t('updateSuccess') : t('createSuccess'));
      setProjectModalOpen(false);
      setEditingProject(null);
      const targetId = editingProject?.id ?? data.id;
      await refreshProjects(targetId);
      if (targetId) {
        await refreshProjectDetails(targetId);
      }
    } else {
      setFeedback(t('errorGeneric'));
    }
  };

  const handleProjectDelete = async (project: Project) => {
    if (!window.confirm(t('confirmDelete'))) return;
    const response = await fetch(`/api/projects/${project.id}`, { method: 'DELETE' });
    if (response.ok) {
      setFeedback(t('deleteSuccess'));
      await refreshProjects();
      setPhasesMap((prev) => {
        const updated = { ...prev };
        delete updated[project.id];
        return updated;
      });
      setAssignments((prev) =>
        prev.filter((assignment) => assignment.project_id !== project.id),
      );
      setMilestones((prev) => prev.filter((milestone) => milestone.project_id !== project.id));
    } else {
      setFeedback(t('errorGeneric'));
    }
  };

  const handlePhaseSubmit = async (values: PhaseFormValues) => {
    const response = await fetch('/api/phases', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (response.ok) {
      setFeedback(t('createSuccess'));
      setPhaseModalOpen(false);
      await refreshProjectDetails(values.project_id);
    } else {
      setFeedback(t('errorGeneric'));
    }
  };

  const handleResourceSubmit = async (values: ResourceFormValues) => {
    const response = await fetch('/api/resources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (response.ok) {
      setFeedback(t('createSuccess'));
      setResourceModalOpen(false);
      await refreshResources();
    } else {
      setFeedback(t('errorGeneric'));
    }
  };

  const handleAssignmentSubmit = async (values: AssignmentFormValues) => {
    const response = await fetch('/api/assignments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (response.ok) {
      setFeedback(t('createSuccess'));
      setAssignmentModalOpen(false);
      await refreshAssignments(values.project_id);
    } else {
      setFeedback(t('errorGeneric'));
    }
  };

  const handleMilestoneSubmit = async (values: MilestoneFormValues) => {
    const response = await fetch('/api/milestones', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (response.ok) {
      setFeedback(t('createSuccess'));
      setMilestoneModalOpen(false);
      await refreshMilestones();
    } else {
      setFeedback(t('errorGeneric'));
    }
  };

  const selectedPhases = selectedProject ? phasesMap[selectedProject.id] ?? [] : [];
  const selectedMilestones = selectedProject
    ? milestones.filter((milestone) => milestone.project_id === selectedProject.id)
    : [];

  const handleExport = () => {
    window.open('/api/reports/projects', '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20" dir={dir}>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t('dashboard')}</h1>
            <p className="text-sm text-slate-500">{t('projectOverview')}</p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => {
                setProjectModalOpen(true);
                setEditingProject(null);
              }}
              className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-600"
            >
              + {t('addProject')}
            </button>
            <button
              type="button"
              onClick={() => setResourceModalOpen(true)}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              + {t('addResource')}
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {t('exportReport')}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {t('printReport')}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-6 flex max-w-7xl flex-col gap-6 px-6">
        {feedback && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            {feedback}
          </div>
        )}

        <SummaryCards summary={summary} />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <ProgressChart summary={summary} />
            <ProjectsTable
              projects={projects}
              onSelect={(project) => {
                setSelectedProject(project);
                void refreshProjectDetails(project.id);
              }}
              onEdit={(project) => {
                setEditingProject(project);
                setProjectModalOpen(true);
              }}
              onDelete={handleProjectDelete}
            />
          </div>
          <div className="space-y-6">
            <MilestonesList
              milestones={milestones.slice(0, 5)}
              onAdd={() => setMilestoneModalOpen(true)}
            />
            <NotificationsPanel notifications={notifications} />
          </div>
        </div>

        {selectedProject && (
          <section className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    {selectedProject.name}
                  </h2>
                  <p className="text-sm text-slate-500">{selectedProject.description ?? '—'}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600">
                    {t('status')}: {selectedProject.status}
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600">
                    {t('progress')}: {Math.round(selectedProject.progress)}%
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                  <h3 className="text-sm font-semibold text-slate-700">{t('budget')}</h3>
                  <p className="mt-2 text-lg font-bold text-slate-900">
                    {selectedProject.budget.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500">
                    {t('spent')}: {selectedProject.spent.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                  <h3 className="text-sm font-semibold text-slate-700">{t('riskLevel')}</h3>
                  <p className="mt-2 text-lg font-bold text-slate-900">{selectedProject.risk_level}</p>
                  <p className="text-xs text-slate-500">
                    {t('projectPriority')}: {selectedProject.priority}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">{t('phases')}</h3>
                <button
                  type="button"
                  onClick={() => setPhaseModalOpen(true)}
                  className="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  + {t('addPhase')}
                </button>
              </div>
              <div className="mt-4 space-y-3">
                {selectedPhases.length === 0 && (
                  <div className="rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-400">
                    {t('noData')}
                  </div>
                )}
                {selectedPhases.map((phase) => (
                  <div
                    key={phase.id}
                    className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-800">{phase.name}</h4>
                        <p className="text-xs text-slate-500">{phase.description ?? '—'}</p>
                      </div>
                      <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
                        {Math.round(phase.progress)}%
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-slate-400">
                      {phase.start_date ?? '—'} → {phase.end_date ?? '—'}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-semibold text-slate-900">{t('milestones')}</h3>
                <div className="mt-3 space-y-3">
                  {selectedMilestones.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-400">
                      {t('emptyMilestones')}
                    </div>
                  )}
                  {selectedMilestones.map((milestone) => (
                    <div
                      key={milestone.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
                    >
                      <div>
                        <h4 className="text-sm font-semibold text-slate-800">{milestone.name}</h4>
                        <p className="text-xs text-slate-500">{milestone.description ?? '—'}</p>
                      </div>
                      <span className="text-xs font-semibold text-slate-500">
                        {milestone.due_date ?? '—'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <ResourceAssignments
                projects={projects}
                resources={resources}
                assignments={assignmentsByResource}
                onAssign={(project) => {
                  setSelectedProject(project);
                  setAssignmentModalOpen(true);
                }}
              />
            </div>
          </section>
        )}
      </main>

      <Modal
        open={projectModalOpen}
        onClose={() => {
          setProjectModalOpen(false);
          setEditingProject(null);
        }}
        title={editingProject ? t('editProject') : t('addProject')}
      >
        <ProjectForm
          initial={editingProject ?? undefined}
          onSubmit={handleProjectSubmit}
          onCancel={() => {
            setProjectModalOpen(false);
            setEditingProject(null);
          }}
        />
      </Modal>

      {selectedProject && (
        <Modal
          open={phaseModalOpen}
          onClose={() => setPhaseModalOpen(false)}
          title={t('addPhase')}
        >
          <PhaseForm
            projects={projects}
            projectId={selectedProject.id}
            onSubmit={handlePhaseSubmit}
            onCancel={() => setPhaseModalOpen(false)}
          />
        </Modal>
      )}

      {selectedProject && (
        <Modal
          open={milestoneModalOpen}
          onClose={() => setMilestoneModalOpen(false)}
          title={t('milestones')}
        >
          <MilestoneForm
            projects={projects}
            projectId={selectedProject.id}
            onSubmit={handleMilestoneSubmit}
            onCancel={() => setMilestoneModalOpen(false)}
          />
        </Modal>
      )}

      <Modal
        open={resourceModalOpen}
        onClose={() => setResourceModalOpen(false)}
        title={t('addResource')}
      >
        <ResourceForm
          onSubmit={handleResourceSubmit}
          onCancel={() => setResourceModalOpen(false)}
        />
      </Modal>

      {selectedProject && (
        <Modal
          open={assignmentModalOpen}
          onClose={() => setAssignmentModalOpen(false)}
          title={t('assignResource')}
        >
          <AssignmentForm
            projects={projects}
            resources={resources}
            defaultProjectId={selectedProject.id}
            onSubmit={handleAssignmentSubmit}
            onCancel={() => setAssignmentModalOpen(false)}
          />
        </Modal>
      )}
    </div>
  );
}
