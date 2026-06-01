"use client";

import React, { useState, useEffect } from "react";
import { Plus, Check, DollarSign, FileText, ArrowUpRight, ClipboardList, CheckCircle, Clock } from "lucide-react";

interface Host {
  id: string;
  name: string;
  email: string;
}

interface Booking {
  id: string;
  firstName: string;
  lastName: string;
  stay?: {
    name: string;
  } | null;
}

interface PayoutItem {
  id: string;
  hostId: string;
  host: Host;
  bookingId?: string | null;
  booking?: Booking | null;
  amount: number;
  status: string;
  notes?: string | null;
}

interface PayoutBatch {
  id: string;
  batchNumber: string;
  status: string;
  notes?: string | null;
  totalAmount: number;
  createdAt: string;
  items: PayoutItem[];
}

export default function PayoutsPage() {
  const [batches, setBatches] = useState<PayoutBatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBatch, setSelectedBatch] = useState<PayoutBatch | null>(null);
  
  // Create state
  const [notesInput, setNotesInput] = useState("");
  const [createError, setCreateError] = useState("");
  const [createSuccess, setCreateSuccess] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/payouts");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setBatches(data);
          // If we had a selected batch, refresh its reference from the fresh data
          if (selectedBatch) {
            const updatedSelected = data.find(b => b.id === selectedBatch.id);
            if (updatedSelected) setSelectedBatch(updatedSelected);
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handlePrepareBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError("");
    setCreateSuccess(false);

    try {
      const res = await fetch("/api/admin/payouts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: notesInput })
      });

      const data = await res.json();

      if (res.ok) {
        setNotesInput("");
        setCreateSuccess(true);
        fetchData();
      } else {
        setCreateError(data.message || "Failed to prepare batch");
      }
    } catch (err) {
      setCreateError("An unexpected error occurred");
    }
  };

  const handleUpdateBatchStatus = async (batchId: string, status: string) => {
    try {
      const res = await fetch(`/api/admin/payouts/${batchId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const triggerExport = () => {
    window.open("/api/admin/exports/payouts", "_blank");
  };

  if (loading && batches.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 text-neutral-400">
        Loading payouts preparation portal...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-light tracking-wide mb-2 text-white">Payout Preparation</h1>
          <p className="text-neutral-400">Group completed paid bookings into batches, calculate host earnings, and export ledgers.</p>
        </div>
        <button
          onClick={triggerExport}
          className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 border border-white/10 px-4 py-2 rounded-lg text-sm text-neutral-300 transition-colors"
        >
          Export Payout Ledger <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Prepare Form & Batches List */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Prepare form */}
          <div className="bg-neutral-900 border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Prepare New Payout Batch</h3>
            <p className="text-xs text-neutral-400 mb-4">
              Scans all bookings marked as PAID that have not yet been assigned to a payout batch.
            </p>
            
            {createError && (
              <p className="text-xs bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded mb-4">
                {createError}
              </p>
            )}

            {createSuccess && (
              <p className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3 rounded mb-4">
                Payout batch successfully compiled!
              </p>
            )}

            <form onSubmit={handlePrepareBatch} className="space-y-4">
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Batch Memo / Notes</label>
                <textarea
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  rows={2}
                  placeholder="e.g. End of Month Payouts May 2026"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-white text-neutral-950 font-semibold py-2 rounded text-sm hover:bg-neutral-200 transition-colors"
              >
                Scan & Generate Draft
              </button>
            </form>
          </div>

          {/* Batches List */}
          <div className="bg-neutral-900 border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Payout Batches</h3>
            <div className="space-y-3">
              {batches.length === 0 ? (
                <p className="text-sm text-neutral-500 text-center py-4">No batches generated.</p>
              ) : (
                batches.map((batch) => (
                  <button
                    key={batch.id}
                    onClick={() => setSelectedBatch(batch)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      selectedBatch?.id === batch.id
                        ? "bg-white/10 border-white"
                        : "bg-neutral-950/40 border-white/5 hover:border-white/10 hover:bg-neutral-950/80"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <p className="font-semibold text-white text-sm">{batch.batchNumber}</p>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                        batch.status === "PAID" ? "bg-emerald-500/20 text-emerald-400" :
                        batch.status === "APPROVED" ? "bg-purple-500/20 text-purple-400" :
                        batch.status === "REVIEWING" ? "bg-blue-500/20 text-blue-400" :
                        "bg-neutral-500/20 text-neutral-400"
                      }`}>
                        {batch.status}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-2">Total: ₹{batch.totalAmount.toLocaleString()}</p>
                    <p className="text-[10px] text-neutral-500 mt-1">
                      {new Date(batch.createdAt).toLocaleDateString()} • {batch.items.length} items
                    </p>
                  </button>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Selected Batch Details */}
        <div className="lg:col-span-2">
          {selectedBatch ? (
            <div className="bg-neutral-900 border border-white/10 rounded-xl p-6 space-y-6">
              <div className="flex justify-between items-start border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{selectedBatch.batchNumber}</h3>
                  <p className="text-sm text-neutral-400 mt-1">{selectedBatch.notes}</p>
                </div>
                <div className="flex gap-2">
                  {selectedBatch.status === "DRAFT" && (
                    <button
                      onClick={() => handleUpdateBatchStatus(selectedBatch.id, "REVIEWING")}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-xs transition-colors font-semibold"
                    >
                      Submit for Review
                    </button>
                  )}
                  {selectedBatch.status === "REVIEWING" && (
                    <button
                      onClick={() => handleUpdateBatchStatus(selectedBatch.id, "APPROVED")}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded text-xs transition-colors font-semibold"
                    >
                      Approve Batch
                    </button>
                  )}
                  {selectedBatch.status === "APPROVED" && (
                    <button
                      onClick={() => handleUpdateBatchStatus(selectedBatch.id, "PAID")}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded text-xs transition-colors font-semibold flex items-center gap-1"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Mark Paid
                    </button>
                  )}
                </div>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-neutral-950 p-4 rounded-lg border border-white/5">
                  <p className="text-xs text-neutral-400">Total Payouts</p>
                  <p className="text-2xl font-light mt-1 text-white">₹{selectedBatch.totalAmount.toLocaleString()}</p>
                </div>
                <div className="bg-neutral-950 p-4 rounded-lg border border-white/5">
                  <p className="text-xs text-neutral-400">Number of Hosts</p>
                  <p className="text-2xl font-light mt-1 text-white">
                    {Array.from(new Set(selectedBatch.items.map(i => i.hostId))).length}
                  </p>
                </div>
                <div className="bg-neutral-950 p-4 rounded-lg border border-white/5">
                  <p className="text-xs text-neutral-400">Items / Bookings</p>
                  <p className="text-2xl font-light mt-1 text-white">{selectedBatch.items.length}</p>
                </div>
              </div>

              {/* Items Breakdown */}
              <div className="space-y-3">
                <h4 className="font-semibold text-white text-sm">Payout Itemization</h4>
                <div className="bg-neutral-950 rounded-lg border border-white/5 overflow-hidden">
                  <table className="w-full text-left text-xs text-neutral-300">
                    <thead className="bg-neutral-900 text-neutral-400 uppercase text-[10px]">
                      <tr>
                        <th className="p-3">Host & Brand</th>
                        <th className="p-3">Source Booking</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Payout Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {selectedBatch.items.map((item) => (
                        <tr key={item.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-3">
                            <p className="font-medium text-white">{item.host?.name}</p>
                            <p className="text-[10px] text-neutral-500">{item.host?.email}</p>
                          </td>
                          <td className="p-3">
                            {item.booking ? (
                              <div>
                                <p className="font-medium text-neutral-300">{item.booking.stay?.name}</p>
                                <p className="text-[10px] text-neutral-500">
                                  ID: {item.bookingId?.slice(-6)} • Guest: {item.booking.firstName} {item.booking.lastName}
                                </p>
                              </div>
                            ) : "Manual adjustment"}
                          </td>
                          <td className="p-3">
                            <span className={`inline-block px-2 py-0.5 rounded text-[9px] uppercase font-bold ${
                              item.status === "PAID" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="p-3 text-right font-semibold text-white">
                            ₹{item.amount.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-neutral-900/40 border border-dashed border-white/10 rounded-xl h-96 flex flex-col items-center justify-center text-neutral-500 p-8 text-center">
              <ClipboardList className="w-12 h-12 mb-3 text-neutral-600" />
              <h3 className="font-medium text-neutral-300 mb-1">No Batch Selected</h3>
              <p className="text-xs text-neutral-500 max-w-xs">
                Select a payout batch from the sidebar list to inspect individual items, update statuses, or perform manual accounting checks.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
