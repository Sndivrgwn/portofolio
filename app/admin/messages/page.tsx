"use client";

import React, { useEffect, useState } from "react";
import { CheckCheck, MailOpen, Trash2 } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { useToast } from "@/components/ui/Toast";
import type { MessageItem } from "@/lib/types";

export default function AdminMessagesPage() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [loading, setLoading] = useState(() => isSupabaseConfigured());

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (!active) return;
        if (data) setMessages(data as MessageItem[]);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleRead = async (msg: MessageItem) => {
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    const next = !msg.is_read;
    const { error } = await supabase
      .from("messages")
      .update({ is_read: next })
      .eq("id", msg.id);
    if (!error) {
      setMessages(
        messages.map((m) => (m.id === msg.id ? { ...m, is_read: next } : m))
      );
      toast(next ? "Ditandai sudah dibaca." : "Ditandai belum dibaca.");
    }
  };

  const remove = async (msg: MessageItem) => {
    if (!window.confirm(`Hapus pesan dari ${msg.name}?`)) return;
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    const { error } = await supabase.from("messages").delete().eq("id", msg.id);
    if (!error) {
      setMessages(messages.filter((m) => m.id !== msg.id));
      toast("Pesan dihapus.");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="border-b border-brand-ink/15 pb-4">
        <span className="label-caps text-brand-blue">INBOX</span>
        <h1 className="font-display-title text-4xl">MESSAGES</h1>
      </div>

      {loading ? (
        <div className="h-48 rounded-[20px] bg-brand-gray animate-pulse" />
      ) : messages.length === 0 ? (
        <div className="rounded-[20px] bg-white p-10 text-center text-sm text-brand-muted border border-brand-ink/10">
          Belum ada pesan masuk dari form kontak.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {messages.map((msg) => (
            <article
              key={msg.id}
              className={`rounded-[20px] p-6 border ${
                msg.is_read
                  ? "bg-white border-brand-ink/10"
                  : "bg-brand-gray border-brand-blue"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-bold text-base text-brand-ink">
                      {msg.name}
                    </h2>
                    {!msg.is_read && (
                      <span className="rounded-full bg-brand-yellow px-2.5 py-0.5 text-[10px] font-bold uppercase text-brand-ink">
                        BARU
                      </span>
                    )}
                  </div>
                  <a
                    href={`mailto:${msg.email}`}
                    className="text-xs font-medium text-brand-blue hover:underline"
                  >
                    {msg.email}
                  </a>
                  <p className="text-[11px] text-brand-muted mt-0.5">
                    {new Date(msg.created_at).toLocaleString("id-ID")}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleRead(msg)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-ink/20 bg-white px-3 py-1.5 text-xs font-bold text-brand-ink hover:bg-brand-yellow"
                  >
                    {msg.is_read ? (
                      <>
                        <MailOpen className="h-3.5 w-3.5" />
                        <span>Tandai Belum Dibaca</span>
                      </>
                    ) : (
                      <>
                        <CheckCheck className="h-3.5 w-3.5" />
                        <span>Tandai Dibaca</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(msg)}
                    aria-label="Hapus pesan"
                    className="rounded-full border border-red-200 bg-white p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-brand-ink/90 whitespace-pre-line border-t border-brand-ink/10 pt-4">
                {msg.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
