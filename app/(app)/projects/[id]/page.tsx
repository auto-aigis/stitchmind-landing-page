'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertTriangle,
  ChevronLeft,
  Download,
  Loader2,
  Share2,
  Trash2,
  FileText,
} from 'lucide-react';
import { projectApi, exportApi } from '@/app/_lib/api';
import { useAuth } from '@/app/_components/AuthProvider';
import type { Project, ProjectRow } from '@/app/_lib/types';

function ProjectDetail({ projectId }: { projectId: string }) {
  const router = useRouter();
  const { user } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notes, setNotes] = useState('');
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    projectApi
      .get(projectId)
      .then((data) => {
        setProject(data);
        setNotes(data.notes || '');
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load project'))
      .finally(() => setLoading(false));
  }, [projectId]);

  const handleRowToggle = async (row: ProjectRow, checked: boolean) => {
    if (!project) return;
    setSaving(true);
    try {
      const updatedRows = project.rows.map((r) => ({
        row_id: r.id,
        is_complete: r.id === row.id ? checked : r.is_complete,
      }));
      const updated = await projectApi.updateRows(projectId, updatedRows);
      setProject(updated);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to update');
    } finally {
      setSaving(false);
    }
  };

  const handleNotesSave = async () => {
    setSaving(true);
    try {
      const updated = await projectApi.update(projectId, { notes });
      setProject(updated);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save notes');
    } finally {
      setSaving(false);
    }
  };

  const handleExport = async (format: 'text' | 'pdf') => {
    if (format === 'pdf' && user?.tier !== 'pro' && user?.tier !== 'maker') {
      setError('PDF export requires Maker or Pro tier');
      return;
    }
    try {
      const result = await exportApi.export(projectId, format);
      if (format === 'text') {
        const blob = new Blob([result.content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${project?.title || 'pattern'}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Export failed');
    }
  };

  const handleShare = async () => {
    if (!project) return;
    if (user?.tier !== 'pro') {
      router.push('/pricing');
      return;
    }
    try {
      const result = await projectApi.share(projectId);
      setShareUrl(result.share_url);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to share');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this project?')) return;
    try {
      await projectApi.delete(projectId);
      router.push('/dashboard');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Delete failed');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-[200px]">Loading...</div>;
  }

  if (!project) {
    return <div className="text-center py-12">Project not found</div>;
  }

  const completed = project.rows?.filter((r) => r.is_complete).length || 0;
  const total = project.rows?.length || 1;
  const progress = Math.round((completed / total) * 100);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-gray-900">{project.title}</h1>
          <p className="text-sm text-gray-500">
            Row {project.current_row || 1} of {total}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => handleExport('text')}>
            <FileText className="w-4 h-4 mr-1" />
            Text
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleExport('pdf')}
            disabled={user?.tier !== 'pro' && user?.tier !== 'maker'}
          >
            <Download className="w-4 h-4 mr-1" />
            PDF
          </Button>
          <Button variant="outline" size="sm" onClick={handleShare}>
            <Share2 className="w-4 h-4 mr-1" />
            Share
          </Button>
          <Button variant="outline" size="sm" onClick={handleDelete}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {error && <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg">{error}</div>}

      {shareUrl && (
        <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-lg flex items-center justify-between">
          <span>Share URL: {shareUrl}</span>
          <Button size="sm" variant="ghost" onClick={() => setShareUrl(null)}>×</Button>
        </div>
      )}

      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span>{completed}/{total} rows ({progress}%)</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-gray-900 transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          {project.rows?.map((row) => (
            <div
              key={row.id}
              className={`flex items-start gap-3 p-3 rounded-lg border ${
                row.is_complete ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200'
              }`}
            >
              <Checkbox
                checked={row.is_complete}
                onCheckedChange={(checked) => handleRowToggle(row, checked as boolean)}
                disabled={saving}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-500">Row {row.row_number}</span>
                  {row.is_flagged && (
                    <Badge variant={row.flag_type === 'sizing' ? 'default' : 'secondary'} className="text-xs">
                      {row.flag_type === 'sizing' ? 'Sizing' : 'Review'}
                    </Badge>
                  )}
                </div>
                <p className={`text-sm ${row.is_complete ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                  {row.instruction}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes about your project..."
                className="min-h-[150px] mb-3"
              />
              <Button onClick={handleNotesSave} disabled={saving} className="w-full">
                {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                Save Notes
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const [projectId, setProjectId] = useState<string>('');
  const searchParams = useSearchParams();

  useEffect(() => {
    params.then((p) => setProjectId(p.id));
  }, [params]);

  if (!projectId) {
    return <div className="flex items-center justify-center min-h-[200px]">Loading...</div>;
  }

  return <ProjectDetail projectId={projectId} />;
}