'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, Folder, ChevronRight } from 'lucide-react';
import { projectApi } from '@/app/_lib/api';
import { useAuth } from '@/app/_components/AuthProvider';
import type { Project } from '@/app/_lib/types';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && user) {
      projectApi
        .list()
        .then(setProjects)
        .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load projects'))
        .finally(() => setLoadingProjects(false));
    }
  }, [loading, user]);

  if (loading) {
    return <div className="flex items-center justify-center min-h-[200px]">Loading...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.display_name || user?.email}</p>
        </div>
        <Link href="/parse">
          <Button>
            <PlusCircle className="w-4 h-4 mr-2" />
            Parse New Pattern
          </Button>
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">{error}</div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loadingProjects ? (
          <div className="col-span-full text-center py-12 text-gray-500">Loading projects...</div>
        ) : projects.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Folder className="w-12 h-12 text-gray-300 mb-4" />
              <p className="text-gray-600 mb-4">No projects yet</p>
              <Link href="/parse">
                <Button variant="outline">Parse Your First Pattern</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          projects.map((project) => {
            const completed = project.rows?.filter((r) => r.is_complete).length || 0;
            const total = project.rows?.length || 1;
            const progress = Math.round((completed / total) * 100);
            return (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <CardDescription>
                      {completed}/{total} rows complete
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gray-900 transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{progress}% complete</span>
                        <ChevronRight className="w-4 h-4 ml-auto" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}