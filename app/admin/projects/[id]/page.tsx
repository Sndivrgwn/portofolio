"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { ProjectForm } from "@/components/admin/ProjectForm";
import type { Project } from "@/lib/types";

export default function EditProjectPage() {
  const params = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured() || !params?.id) {
        setLoading(false);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase
        .from("projects")
        .select("*")
        .eq("id", params.id)
        .maybeSingle();
      if (data) setProject(data as Project);
      setLoading(false);
    }
    load();
  }, [params?.id]);

  if (loading) {
    return <div className="h-72 rounded-[20px] bg-brand-gray animate-pulse" />;
  }

  if (!project) {
    return (
      <div className="rounded-[20px] bg-white p-8 text-center text-sm text-brand-muted">
        Proyek tidak ditemukan.
      </div>
    );
  }

  return <ProjectForm initialProject={project} />;
}
