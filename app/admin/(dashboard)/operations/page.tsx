"use client";

import React, { useState, useEffect } from "react";
import { 
  DollarSign, 
  AlertTriangle, 
  XOctagon, 
  CheckCircle, 
  Edit, 
  Eye, 
  Award, 
  Settings, 
  CheckSquare, 
  Square,
  Activity,
  ArrowUpRight
} from "lucide-react";

interface Stay {
  id: string;
  name: string;
  location: string;
  qualityScore: number;
  qualityChecklist?: {
    hasWifi: boolean;
    hasPowerBackup: boolean;
    hasCleanLinen: boolean;
    hasFirstAid: boolean;
    isNoiseFree: boolean;
    hasSecureLock: boolean;
  } | null;
}

interface Booking {
  id: string;
  firstName: string;
  lastName: string;
  totalAmount: number;
  status: string;
  stay?: Stay;
}

interface CommissionRecord {
  id: string;
  bookingId: string;
  baseAmount: number;
  commissionRate: number;
  grossCommission: number;
  creatorFee: number;
  referralReward: number;
  netPlatformFee: number;
  notes?: string;
  booking?: Booking;
}

interface CancellationRequest {
  id: string;
  bookingId: string;
  reason: string;
  status: string;
  createdAt: string;
  refundRecord?: {
    id: string;
    amount: number;
    status: string;
  } | null;
  booking?: Booking;
}

interface Dispute {
  id: string;
  bookingId: string;
  raisedById: string;
  raisedByType: string;
  reason: string;
  details: string;
  status: string;
  resolutionNotes?: string;
  booking?: Booking;
}

export default function OperationsDashboard() {
  const [activeTab, setActiveTab] = useState<"commissions" | "cancellations" | "disputes" | "quality">("commissions");
  
  // Data states
  const [commissions, setCommissions] = useState<CommissionRecord[]>([]);
  const [cancellations, setCancellations] = useState<CancellationRequest[]>([]);
  const [disputes, setDisputes] = useState<Dispute[]>([]);
  const [stays, setStays] = useState<Stay[]>([]);
  const [loading, setLoading] = useState(true);

  // Modals / Edits
  const [selectedCommission, setSelectedCommission] = useState<CommissionRecord | null>(null);
  const [commissionRateInput, setCommissionRateInput] = useState("");
  const [notesInput, setNotesInput] = useState("");
  
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null);
  const [resolutionInput, setResolutionInput] = useState("");
  
  const [selectedStay, setSelectedStay] = useState<Stay | null>(null);
  const [checklistInput, setChecklistInput] = useState({
    hasWifi: false,
    hasPowerBackup: false,
    hasCleanLinen: false,
    hasFirstAid: false,
    isNoiseFree: false,
    hasSecureLock: false,
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [commRes, cancelRes, disputeRes, stayRes] = await Promise.all([
        fetch("/api/admin/commissions").then(res => res.json()),
        fetch("/api/admin/cancellations").then(res => res.json()),
        fetch("/api/admin/disputes").then(res => res.json()),
        fetch("/api/admin/stays").then(res => res.json())
      ]);

      if (Array.isArray(commRes)) setCommissions(commRes);
      if (Array.isArray(cancelRes)) setCancellations(cancelRes);
      if (Array.isArray(disputeRes)) setDisputes(disputeRes);
      if (Array.isArray(stayRes)) setStays(stayRes);
    } catch (err) {
      console.error("Failed to load operations data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCommissionOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCommission) return;
    try {
      const res = await fetch(`/api/admin/commissions/${selectedCommission.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          commissionRate: parseFloat(commissionRateInput) / 100,
          notes: notesInput
        })
      });
      if (res.ok) {
        setSelectedCommission(null);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleResolveDispute = async (status: "RESOLVED" | "CLOSED") => {
    if (!selectedDispute) return;
    try {
      const res = await fetch(`/api/admin/disputes/${selectedDispute.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          resolutionNotes: resolutionInput || "Resolved by admin."
        })
      });
      if (res.ok) {
        setSelectedDispute(null);
        setResolutionInput("");
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancellationAction = async (id: string, status: "APPROVED" | "REJECTED") => {
    try {
      const res = await fetch(`/api/admin/cancellations/${id}`, {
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

  const handleSaveChecklist = async (stayId: string) => {
    try {
      const res = await fetch(`/api/admin/stays/${stayId}/quality`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checklistInput)
      });
      if (res.ok) {
        setSelectedStay(null);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const triggerExport = (type: "commissions" | "payouts" | "leads") => {
    window.open(`/api/admin/exports/${type}`, "_blank");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 text-neutral-400">
        <Activity className="animate-spin mr-2" /> Loading operations ledger...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-light tracking-wide mb-2 text-white">Operations Dashboard</h1>
          <p className="text-neutral-400">Manage marketplace commissions, cancellations, disputes, and property quality.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => triggerExport("commissions")}
            className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 border border-white/10 px-4 py-2 rounded-lg text-sm text-neutral-300 transition-colors"
          >
            Export Commissions <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        {[
          { id: "commissions", name: "Commissions", icon: DollarSign },
          { id: "cancellations", name: "Cancellations", icon: XOctagon },
          { id: "disputes", name: "Disputes", icon: AlertTriangle },
          { id: "quality", name: "Quality Checklists", icon: Award },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 border-b-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "border-white text-white bg-white/5"
                : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.name}
          </button>
        ))}
      </div>

      {/* Commissions Tab */}
      {activeTab === "commissions" && (
        <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden">
          <table className="w-full text-left text-sm text-neutral-300">
            <thead className="bg-neutral-950 text-neutral-400 uppercase text-xs">
              <tr>
                <th className="p-4">Booking / Stay</th>
                <th className="p-4">Base Amount</th>
                <th className="p-4">Comm. Rate</th>
                <th className="p-4">Gross Comm.</th>
                <th className="p-4">Creator / Referral</th>
                <th className="p-4">Net Platform Fee</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {commissions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-neutral-500">No commission records generated yet.</td>
                </tr>
              ) : (
                commissions.map((comm) => (
                  <tr key={comm.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-white">{comm.booking?.stay?.name || "Stay details missing"}</p>
                      <p className="text-xs text-neutral-500">Booking ID: {comm.bookingId}</p>
                    </td>
                    <td className="p-4">₹{comm.baseAmount.toLocaleString()}</td>
                    <td className="p-4">{(comm.commissionRate * 100).toFixed(0)}%</td>
                    <td className="p-4">₹{comm.grossCommission.toLocaleString()}</td>
                    <td className="p-4 text-xs text-neutral-400">
                      Creator: ₹{comm.creatorFee} <br />
                      Referral: ₹{comm.referralReward}
                    </td>
                    <td className="p-4 font-semibold text-emerald-400">₹{comm.netPlatformFee.toLocaleString()}</td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => {
                          setSelectedCommission(comm);
                          setCommissionRateInput((comm.commissionRate * 100).toString());
                          setNotesInput(comm.notes || "");
                        }}
                        className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded text-xs transition-colors flex items-center gap-1 ml-auto"
                      >
                        <Edit className="w-3.5 h-3.5" /> Override
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Cancellations Tab */}
      {activeTab === "cancellations" && (
        <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden">
          <table className="w-full text-left text-sm text-neutral-300">
            <thead className="bg-neutral-950 text-neutral-400 uppercase text-xs">
              <tr>
                <th className="p-4">Stay & Guest</th>
                <th className="p-4">Reason</th>
                <th className="p-4">Refund Status</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {cancellations.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-neutral-500">No cancellation requests found.</td>
                </tr>
              ) : (
                cancellations.map((cancel) => (
                  <tr key={cancel.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-white">{cancel.booking?.stay?.name}</p>
                      <p className="text-xs text-neutral-400">Guest: {cancel.booking?.firstName} {cancel.booking?.lastName}</p>
                    </td>
                    <td className="p-4 text-xs max-w-xs">{cancel.reason}</td>
                    <td className="p-4">
                      {cancel.refundRecord ? (
                        <div>
                          <p className="text-xs font-semibold">₹{cancel.refundRecord.amount.toLocaleString()}</p>
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] uppercase font-bold mt-1 ${
                            cancel.refundRecord.status === "PROCESSED" ? "bg-emerald-500/20 text-emerald-400" :
                            cancel.refundRecord.status === "PROCESSING" ? "bg-blue-500/20 text-blue-400" :
                            "bg-amber-500/20 text-amber-400"
                          }`}>
                            {cancel.refundRecord.status}
                          </span>
                        </div>
                      ) : "No Refund Setup"}
                    </td>
                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-1 rounded text-xs uppercase font-bold ${
                        cancel.status === "APPROVED" ? "bg-emerald-500/20 text-emerald-400" :
                        cancel.status === "REJECTED" ? "bg-red-500/20 text-red-400" :
                        "bg-amber-500/20 text-amber-400"
                      }`}>
                        {cancel.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {cancel.status === "PENDING" && (
                        <div className="flex gap-2 justify-end">
                          <button 
                            onClick={() => handleCancellationAction(cancel.id, "APPROVED")}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded text-xs transition-colors"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleCancellationAction(cancel.id, "REJECTED")}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded text-xs transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Disputes Tab */}
      {activeTab === "disputes" && (
        <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden">
          <table className="w-full text-left text-sm text-neutral-300">
            <thead className="bg-neutral-950 text-neutral-400 uppercase text-xs">
              <tr>
                <th className="p-4">Stay & Party</th>
                <th className="p-4">Reason / Issue</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {disputes.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-neutral-500">No disputes active.</td>
                </tr>
              ) : (
                disputes.map((disp) => (
                  <tr key={disp.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-white">{disp.booking?.stay?.name}</p>
                      <p className="text-xs text-neutral-400">Raised By: {disp.raisedByType} (ID: {disp.raisedById.slice(-6)})</p>
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-neutral-200">{disp.reason}</p>
                      <p className="text-xs text-neutral-400 max-w-sm mt-1">{disp.details}</p>
                      {disp.resolutionNotes && (
                        <p className="text-xs text-emerald-400 mt-2 bg-emerald-400/10 p-2 rounded">
                          <strong>Resolution:</strong> {disp.resolutionNotes}
                        </p>
                      )}
                    </td>
                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-1 rounded text-xs uppercase font-bold ${
                        disp.status === "RESOLVED" || disp.status === "CLOSED" ? "bg-emerald-500/20 text-emerald-400" :
                        disp.status === "UNDER_REVIEW" ? "bg-blue-500/20 text-blue-400" :
                        "bg-amber-500/20 text-amber-400"
                      }`}>
                        {disp.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {disp.status !== "RESOLVED" && disp.status !== "CLOSED" && (
                        <button 
                          onClick={() => setSelectedDispute(disp)}
                          className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded text-xs transition-colors"
                        >
                          Resolve
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Stays Quality Tab */}
      {activeTab === "quality" && (
        <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden">
          <table className="w-full text-left text-sm text-neutral-300">
            <thead className="bg-neutral-950 text-neutral-400 uppercase text-xs">
              <tr>
                <th className="p-4">Stay & Location</th>
                <th className="p-4">Quality Score</th>
                <th className="p-4">Quality Tier</th>
                <th className="p-4 text-right">Checklist</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {stays.map((stay) => {
                let tier = "BASIC";
                let tierColor = "bg-neutral-500/20 text-neutral-400";
                if (stay.qualityScore >= 95) {
                  tier = "SIGNATURE";
                  tierColor = "bg-purple-500/20 text-purple-400";
                } else if (stay.qualityScore >= 85) {
                  tier = "PREMIUM";
                  tierColor = "bg-emerald-500/20 text-emerald-400";
                } else if (stay.qualityScore >= 70) {
                  tier = "CURATED";
                  tierColor = "bg-blue-500/20 text-blue-400";
                }
                
                return (
                  <tr key={stay.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-white">{stay.name}</p>
                      <p className="text-xs text-neutral-400">{stay.location}</p>
                    </td>
                    <td className="p-4 text-lg font-semibold text-white">{stay.qualityScore || 100}/100</td>
                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-1 rounded text-xs uppercase font-bold ${tierColor}`}>
                        {tier}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => {
                          setSelectedStay(stay);
                          setChecklistInput(stay.qualityChecklist || {
                            hasWifi: false,
                            hasPowerBackup: false,
                            hasCleanLinen: false,
                            hasFirstAid: false,
                            isNoiseFree: false,
                            hasSecureLock: false,
                          });
                        }}
                        className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded text-xs transition-colors flex items-center gap-1 ml-auto"
                      >
                        <Settings className="w-3.5 h-3.5" /> Adjust Checklist
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Commission Override Modal */}
      {selectedCommission && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleCommissionOverride} className="bg-neutral-900 border border-white/10 rounded-xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">Override Commission</h3>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">New Commission Rate (%)</label>
              <input 
                type="number" 
                step="0.1" 
                max="100" 
                min="0"
                value={commissionRateInput} 
                onChange={(e) => setCommissionRateInput(e.target.value)}
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Admin Notes</label>
              <textarea 
                value={notesInput} 
                onChange={(e) => setNotesInput(e.target.value)}
                rows={3}
                placeholder="Why is this commission being overridden?"
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button 
                type="button" 
                onClick={() => setSelectedCommission(null)}
                className="px-4 py-2 text-xs bg-neutral-800 text-neutral-400 hover:text-white rounded transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 text-xs bg-white text-neutral-950 font-semibold hover:bg-neutral-200 rounded transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Dispute Resolve Modal */}
      {selectedDispute && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 border border-white/10 rounded-xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">Resolve Booking Dispute</h3>
            <p className="text-xs text-neutral-400">Issue: {selectedDispute.reason}</p>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Resolution Actions / Notes</label>
              <textarea 
                value={resolutionInput} 
                onChange={(e) => setResolutionInput(e.target.value)}
                rows={4}
                placeholder="Summarize the action taken to resolve this dispute..."
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button 
                type="button" 
                onClick={() => setSelectedDispute(null)}
                className="px-4 py-2 text-xs bg-neutral-800 text-neutral-400 hover:text-white rounded transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleResolveDispute("RESOLVED")}
                className="px-4 py-2 text-xs bg-emerald-600 text-white font-semibold hover:bg-emerald-700 rounded transition-colors"
              >
                Mark Resolved
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quality Checklist Modal */}
      {selectedStay && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 border border-white/10 rounded-xl max-w-md w-full p-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Verify Quality Checklist</h3>
              <p className="text-xs text-neutral-400">Recalculates quality score for: {selectedStay.name}</p>
            </div>
            
            <div className="space-y-3">
              {[
                { key: "hasWifi", label: "High-Speed Wi-Fi Installed" },
                { key: "hasPowerBackup", label: "Power Backup / Generator Active" },
                { key: "hasCleanLinen", label: "Clean Linen & Towels Provided" },
                { key: "hasFirstAid", label: "First Aid Kit & Emergency Contacts" },
                { key: "isNoiseFree", label: "Noise-Free environment verified" },
                { key: "hasSecureLock", label: "Secure Digital Locks / Safety Lockers" },
              ].map((item) => (
                <button
                  key={item.key}
                  onClick={() => setChecklistInput(prev => ({
                    ...prev,
                    [item.key]: !prev[item.key as keyof typeof prev]
                  }))}
                  className="flex items-center gap-3 w-full text-left p-3 bg-neutral-950/50 hover:bg-neutral-950 border border-white/5 rounded-lg text-sm text-neutral-200 transition-colors"
                >
                  {checklistInput[item.key as keyof typeof checklistInput] ? (
                    <CheckSquare className="w-5 h-5 text-white" />
                  ) : (
                    <Square className="w-5 h-5 text-neutral-600" />
                  )}
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
              <button 
                type="button" 
                onClick={() => setSelectedStay(null)}
                className="px-4 py-2 text-xs bg-neutral-800 text-neutral-400 hover:text-white rounded transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleSaveChecklist(selectedStay.id)}
                className="px-4 py-2 text-xs bg-white text-neutral-950 font-semibold hover:bg-neutral-200 rounded transition-colors"
              >
                Save & Recalculate Score
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
