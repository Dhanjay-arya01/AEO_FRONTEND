'use client';

import React, { useState, useEffect } from 'react';
import {
  Layers,
  Play,
  Pause,
  RotateCcw,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Info,
  Code2,
} from 'lucide-react';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { AdminTopbar } from '@/components/layout/AdminTopbar';
import { Modal } from '@/components/ui/Modal';
import {
  getQueues,
  getDLQ,
  retryQueueJob,
  removeQueueJob,
  pauseQueue,
  resumeQueue,
  QueueStats,
  DLQJob,
} from '@/lib/mock-api';

export default function AdminQueuesPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [queues, setQueues] = useState<QueueStats[]>([]);
  const [dlq, setDlq] = useState<DLQJob[]>([]);
  const [loading, setLoading] = useState(true);

  // Dialog state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState<{
    type: 'retry' | 'remove' | 'pause' | 'resume';
    targetName: string;
    jobId?: string;
  } | null>(null);

  // Inspect modal
  const [inspectJob, setInspectJob] = useState<DLQJob | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const [qData, dData] = await Promise.all([getQueues(), getDLQ()]);
      setQueues(qData);
      setDlq(dData);
      setLoading(false);
    }
    load();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleActionConfirm = async () => {
    if (!modalAction) return;

    if (modalAction.type === 'pause') {
      await pauseQueue(modalAction.targetName);
      setQueues(
        queues.map((q) => (q.name === modalAction.targetName ? { ...q, isPaused: true } : q))
      );
      showToast(`Queue "${modalAction.targetName}" paused.`);
    } else if (modalAction.type === 'resume') {
      await resumeQueue(modalAction.targetName);
      setQueues(
        queues.map((q) => (q.name === modalAction.targetName ? { ...q, isPaused: false } : q))
      );
      showToast(`Queue "${modalAction.targetName}" resumed.`);
    } else if (modalAction.type === 'retry' && modalAction.jobId) {
      await retryQueueJob(modalAction.targetName, modalAction.jobId);
      setDlq(dlq.filter((j) => j.jobId !== modalAction.jobId));
      showToast(`Requeued ${modalAction.jobId} into ${modalAction.targetName}.`);
    } else if (modalAction.type === 'remove' && modalAction.jobId) {
      await removeQueueJob(modalAction.targetName, modalAction.jobId);
      setDlq(dlq.filter((j) => j.jobId !== modalAction.jobId));
      showToast(`Removed job ${modalAction.jobId}.`);
    }

    setModalOpen(false);
    setModalAction(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <AdminSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <AdminTopbar onOpenMobile={() => setMobileOpen(true)} title="Queue Orchestrator" />

        {/* Toast alert */}
        {toastMessage && (
          <div className="fixed top-20 right-8 z-50 rounded-xl bg-[#192235] text-white px-4 py-2.5 text-xs font-semibold shadow-lg animate-in slide-in-from-top-2">
            {toastMessage}
          </div>
        )}

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 mb-2">
                <Layers size={13} />
                <span>BullMQ & Redis Workload Engine</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Queues & Dead Letter Queue (DLQ)
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Inspect BullMQ distributed job states, paused queues, worker concurrency, and failed job retries.
              </p>
            </div>
          </div>

          {/* Section 1: BullMQ Queues Grid */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#8E98A8]">
              Active BullMQ Queues ({queues.length})
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {queues.map((q) => (
                <div
                  key={q.name}
                  className={`saas-card p-5 bg-white border transition-all ${
                    q.isPaused ? 'border-amber-300 bg-amber-50/20' : 'border-[#EAE4DE]'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase font-bold text-purple-700">
                        {q.name}
                      </span>
                      <h3 className="text-sm font-bold text-[#192235]">{q.label}</h3>
                    </div>

                    <button
                      onClick={() => {
                        setModalAction({
                          type: q.isPaused ? 'resume' : 'pause',
                          targetName: q.name,
                        });
                        setModalOpen(true);
                      }}
                      className={`rounded-lg p-1.5 transition-colors ${
                        q.isPaused
                          ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                      title={q.isPaused ? 'Resume queue' : 'Pause queue'}
                    >
                      {q.isPaused ? <Play size={13} /> : <Pause size={13} />}
                    </button>
                  </div>

                  {/* Status counts grid */}
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs border-y border-[#EAE4DE] py-3">
                    <div>
                      <span className="text-[10px] font-bold text-[#8E98A8] uppercase">Waiting</span>
                      <p className="font-bold text-amber-600 text-sm mt-0.5">{q.waiting}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-[#8E98A8] uppercase">Active</span>
                      <p className="font-bold text-blue-600 text-sm mt-0.5">{q.active}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-[#8E98A8] uppercase">Failed</span>
                      <p className="font-bold text-rose-600 text-sm mt-0.5">{q.failed}</p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#5F6B7C]">
                    <span>Completed: <b>{q.completed.toLocaleString()}</b></span>
                    <span>Delayed: <b>{q.delayed}</b></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Dead Letter Queue (DLQ) */}
          <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden space-y-4">
            <div className="p-6 border-b border-[#EAE4DE] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-rose-100 text-rose-700">
                  <ShieldAlert size={20} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#192235]">Dead Letter Queue (DLQ)</h2>
                  <p className="text-xs text-[#5F6B7C]">
                    Jobs exceeding maximum retry limits requiring manual intervention or investigation
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-rose-100 text-rose-800 px-3 py-1 text-xs font-bold">
                {dlq.length} Unresolved Errors
              </span>
            </div>

            <div className="p-6 divide-y divide-[#EAE4DE]">
              {dlq.map((job) => (
                <div key={job.id} className="py-4 first:pt-0 last:pb-0 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-extrabold text-[#192235]">{job.jobId}</span>
                        <span className="rounded bg-stone-100 text-stone-700 px-2 py-0.5 text-[10px] font-mono font-bold">
                          queue: {job.queue}
                        </span>
                        <span className="text-xs text-[#8E98A8]">Audit: {job.domain}</span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-rose-700">
                        Reason: {job.reason}
                      </p>
                      <span className="text-[11px] text-[#8E98A8]">
                        Failed: {job.failedAt} · Retries exhausted: {job.retries}/{job.maxRetries}
                      </span>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setInspectJob(job)}
                        className="rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3 py-1.5 text-xs font-semibold text-[#192235] hover:bg-[#F5F1ED] transition-colors"
                      >
                        Inspect Payload
                      </button>

                      <button
                        onClick={() => {
                          setModalAction({
                            type: 'retry',
                            targetName: job.queue,
                            jobId: job.jobId,
                          });
                          setModalOpen(true);
                        }}
                        className="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors flex items-center gap-1"
                      >
                        <RotateCcw size={12} />
                        <span>Retry</span>
                      </button>

                      <button
                        onClick={() => {
                          setModalAction({
                            type: 'remove',
                            targetName: job.queue,
                            jobId: job.jobId,
                          });
                          setModalOpen(true);
                        }}
                        className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors flex items-center gap-1"
                      >
                        <Trash2 size={12} />
                        <span>Discard</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Confirmation Dialog Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          modalAction?.type === 'pause'
            ? 'Pause Queue Processing?'
            : modalAction?.type === 'resume'
            ? 'Resume Queue Processing?'
            : modalAction?.type === 'retry'
            ? 'Retry Dead Letter Job?'
            : 'Remove Job from Queue?'
        }
        description="Please confirm your queue operator action."
        footer={
          <>
            <button
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#DFD9D2] px-4 py-2 text-xs font-semibold text-[#192235] hover:bg-[#FAF7F5]"
            >
              Cancel
            </button>
            <button
              onClick={handleActionConfirm}
              className={`rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs ${
                modalAction?.type === 'remove'
                  ? 'bg-rose-600 hover:bg-rose-700'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              Confirm
            </button>
          </>
        }
      >
        <p className="text-xs text-[#5F6B7C]">
          Target: <b className="text-[#192235]">{modalAction?.targetName}</b>
          {modalAction?.jobId && ` · Job ID: ${modalAction?.jobId}`}
        </p>
      </Modal>

      {/* Inspect Payload Modal */}
      {inspectJob && (
        <Modal
          isOpen={true}
          onClose={() => setInspectJob(null)}
          title={`Job Payload: ${inspectJob.jobId}`}
          description={`Target domain: ${inspectJob.domain} (Queue: ${inspectJob.queue})`}
          maxWidth="xl"
          footer={
            <button
              onClick={() => setInspectJob(null)}
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white"
            >
              Close
            </button>
          }
        >
          <div className="space-y-4 text-xs font-mono">
            <div>
              <span className="font-bold text-[#192235] font-sans">Stack Trace:</span>
              <pre className="mt-1.5 p-3 rounded-xl bg-stone-900 text-rose-300 overflow-x-auto text-[11px] leading-relaxed">
                {inspectJob.stackTrace}
              </pre>
            </div>

            <div>
              <span className="font-bold text-[#192235] font-sans">Payload JSON:</span>
              <pre className="mt-1.5 p-3 rounded-xl bg-stone-900 text-emerald-300 overflow-x-auto text-[11px]">
                {JSON.stringify(inspectJob.payload, null, 2)}
              </pre>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
