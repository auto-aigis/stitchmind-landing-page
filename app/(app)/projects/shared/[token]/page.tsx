'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { projectApi } from '@/app/_lib/api';
import type { Project } from '@/app/_lib/types';

export default function SharedProjectPage({ params }: { params: Promise<{ token: string }> }) {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    params.then(async (p) => {
      try {
        const data = await projectApi.getShared(p.token);
        setProject(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Project not found');
      } finally {
        setLoading(false);
      }
    });
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-gray-600 mb-4">{error || 'Project not found'}</p>
            <Link href="/">
              <Button>Go to StitchMind</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const completed = project.rows?.filter((r) => r.is_complete).length || 0;
  const total = project.rows?.length || 1;
  const progress = Math.round((completed / total) * 100);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto p-4 md:p-8">
        <Link href="/" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6">
          <ChevronLeft className="w-4 h-4 mr-1" />
          View on StitchMind
        </Link>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{project.title}</CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="secondary">{completed}/{total} rows</Badge>
              <span className="text-sm text-gray-500">{progress}% complete</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-6">
              <div className="h-full bg-gray-900" style={{ width: `${progress}%` }} />
            </div>

            {project.notes && (
              <div className="mb-6 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700 mb-1">Notes</p>
                <p className="text-sm text-gray-600">{project.notes}</p>
              </div>
            )}

            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {project.rows?.map((row) => (
                <div
                  key={row.id}
                  className={`p-3 rounded-lg border ${
                    row.is_complete ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-500">Row {row.row_number}</span>
                    {row.is_flagged && (
                      <Badge variant={row.flag_type === 'sizing' ? 'default' : 'secondary'} className="text-xs">
                        {row.flag_type === 'sizing' ? 'Sizing' : 'Review'}
                      </Badge>
                    )}
                    {row.is_complete && (
                      <Badge variant="outline" className="text-xs">Complete</Badge>
                    )}
                  </div>
                  <p className={`text-sm ${row.is_complete ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                    {row.instruction}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}