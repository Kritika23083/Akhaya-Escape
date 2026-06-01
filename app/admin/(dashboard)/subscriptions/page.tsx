"use client";

import React, { useState, useEffect } from "react";
import { Plus, Check, Settings, Eye, Trash2, Key, Users, FileText, CheckCircle, HelpCircle } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  price: number;
  stayLimit: number;
  commissionRate: number;
  features: string; // JSON array string
  isActive: boolean;
}

interface Host {
  id: string;
  name: string;
  email: string;
}

interface Subscription {
  id: string;
  hostId: string;
  host: Host;
  planId: string;
  plan: Plan;
  status: string;
  startDate: string;
  endDate: string;
  createdAt: string;
}

export default function SubscriptionsPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [hosts, setHosts] = useState<Host[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);

  // Assignment states
  const [selectedHostId, setSelectedHostId] = useState("");
  const [selectedPlanId, setSelectedPlanId] = useState("");
  const [durationMonths, setDurationMonths] = useState("12");

  // Create plan states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPlanName, setNewPlanName] = useState("");
  const [newPlanPrice, setNewPlanPrice] = useState("");
  const [newPlanLimit, setNewPlanLimit] = useState("");
  const [newPlanRate, setNewPlanRate] = useState("");
  const [newPlanFeatures, setNewPlanFeatures] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const [plansRes, hostsRes, subsRes] = await Promise.all([
        fetch("/api/admin/subscription-plans").then(res => res.json()),
        fetch("/api/admin/hosts").then(res => res.json()),
        fetch("/api/admin/host-subscriptions").then(res => res.json())
      ]);

      if (Array.isArray(plansRes)) setPlans(plansRes);
      if (Array.isArray(hostsRes)) setHosts(hostsRes);
      if (Array.isArray(subsRes)) setSubscriptions(subsRes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAssignPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHostId || !selectedPlanId) return;

    try {
      const res = await fetch("/api/admin/host-subscriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hostId: selectedHostId,
          planId: selectedPlanId,
          durationMonths: parseInt(durationMonths)
        })
      });

      if (res.ok) {
        setSelectedHostId("");
        setSelectedPlanId("");
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const featuresArr = newPlanFeatures.split("\n").map(f => f.trim()).filter(Boolean);
      const res = await fetch("/api/admin/subscription-plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newPlanName,
          price: parseFloat(newPlanPrice),
          stayLimit: parseInt(newPlanLimit),
          commissionRate: parseFloat(newPlanRate) / 100,
          features: featuresArr,
          isActive: true
        })
      });

      if (res.ok) {
        setShowCreateModal(false);
        setNewPlanName("");
        setNewPlanPrice("");
        setNewPlanLimit("");
        setNewPlanRate("");
        setNewPlanFeatures("");
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 text-neutral-400">
        Loading subscriptions portal...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-light tracking-wide mb-2 text-white">Host Subscriptions</h1>
          <p className="text-neutral-400">Manage Host monetization plans and view subscription assignments.</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="bg-white text-neutral-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-neutral-200 transition-colors flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Create Plan
        </button>
      </div>

      {/* Plans List Grid */}
      <div>
        <h2 className="text-xl font-light mb-4 text-white">Active Subscription Tiers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const features = JSON.parse(plan.features || "[]") as string[];
            return (
              <div key={plan.id} className="bg-neutral-900 border border-white/10 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                    <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded uppercase font-bold">
                      {(plan.commissionRate * 100).toFixed(0)}% Fee
                    </span>
                  </div>
                  <p className="text-3xl font-light mb-1 text-white">₹{plan.price.toLocaleString()}<span className="text-xs text-neutral-400 font-normal"> / mo</span></p>
                  <p className="text-xs text-neutral-400 mb-6">Quota: Up to {plan.stayLimit} Stays</p>
                  
                  <ul className="space-y-2 text-sm text-neutral-300">
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-neutral-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Assignment and History section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Assign Form */}
        <div className="bg-neutral-900 border border-white/10 rounded-xl p-6 h-fit">
          <h3 className="text-lg font-semibold text-white mb-4">Assign Plan to Host</h3>
          <form onSubmit={handleAssignPlan} className="space-y-4">
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Select Host</label>
              <select
                value={selectedHostId}
                onChange={(e) => setSelectedHostId(e.target.value)}
                required
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              >
                <option value="">-- Choose Host --</option>
                {hosts.map(host => (
                  <option key={host.id} value={host.id}>{host.name} ({host.email})</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Select Plan</label>
              <select
                value={selectedPlanId}
                onChange={(e) => setSelectedPlanId(e.target.value)}
                required
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              >
                <option value="">-- Choose Plan --</option>
                {plans.map(plan => (
                  <option key={plan.id} value={plan.id}>{plan.name} (₹{plan.price.toLocaleString()}/mo)</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-neutral-400 block mb-1">Duration (Months)</label>
              <input
                type="number"
                min="1"
                max="60"
                value={durationMonths}
                onChange={(e) => setDurationMonths(e.target.value)}
                required
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-white text-neutral-950 font-semibold py-2 rounded text-sm hover:bg-neutral-200 transition-colors mt-2"
            >
              Assign Subscription
            </button>
          </form>
        </div>

        {/* Assignments List */}
        <div className="lg:col-span-2 bg-neutral-900 border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Active Host Plan Assignments</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-neutral-300">
              <thead className="bg-neutral-950 text-neutral-400 uppercase text-xs">
                <tr>
                  <th className="p-3">Host</th>
                  <th className="p-3">Plan</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Valid Until</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {subscriptions.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-neutral-500">No host plans assigned yet.</td>
                  </tr>
                ) : (
                  subscriptions.map((sub) => (
                    <tr key={sub.id}>
                      <td className="p-3">
                        <p className="font-medium text-white">{sub.host?.name}</p>
                        <p className="text-[10px] text-neutral-400">{sub.host?.email}</p>
                      </td>
                      <td className="p-3">
                        <p className="font-medium text-white">{sub.plan?.name}</p>
                        <p className="text-[10px] text-neutral-400">Commission Override: {(sub.plan?.commissionRate * 100).toFixed(0)}%</p>
                      </td>
                      <td className="p-3">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                          sub.status === "ACTIVE" ? "bg-emerald-500/20 text-emerald-400" : "bg-neutral-500/20 text-neutral-400"
                        }`}>
                          {sub.status}
                        </span>
                      </td>
                      <td className="p-3 text-xs text-neutral-400">
                        {new Date(sub.endDate).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Create Plan Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleCreatePlan} className="bg-neutral-900 border border-white/10 rounded-xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">Create Host Subscription Plan</h3>
            
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Plan Name</label>
              <input 
                type="text" 
                required
                value={newPlanName} 
                onChange={(e) => setNewPlanName(e.target.value)}
                placeholder="e.g. Curated Pro"
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Monthly Price (₹)</label>
                <input 
                  type="number" 
                  required
                  value={newPlanPrice} 
                  onChange={(e) => setNewPlanPrice(e.target.value)}
                  placeholder="e.g. 1500"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Stay Quota Limit</label>
                <input 
                  type="number" 
                  required
                  value={newPlanLimit} 
                  onChange={(e) => setNewPlanLimit(e.target.value)}
                  placeholder="e.g. 5"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-neutral-400 block mb-1">Commission RateOverride (%)</label>
              <input 
                type="number" 
                required
                step="0.1"
                value={newPlanRate} 
                onChange={(e) => setNewPlanRate(e.target.value)}
                placeholder="e.g. 12"
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-neutral-400 block mb-1">Plan Features (One per line)</label>
              <textarea 
                required
                value={newPlanFeatures} 
                onChange={(e) => setNewPlanFeatures(e.target.value)}
                rows={4}
                placeholder="Prioritized Support&#10;Collection Placement Eligibility&#10;12% booking commission"
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button 
                type="button" 
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-xs bg-neutral-800 text-neutral-400 hover:text-white rounded transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 text-xs bg-white text-neutral-950 font-semibold hover:bg-neutral-200 rounded transition-colors"
              >
                Create Tier
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
