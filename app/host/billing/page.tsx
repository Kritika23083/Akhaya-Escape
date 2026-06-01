"use client";

import React, { useState, useEffect } from "react";
import { CreditCard, Check, Zap, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  price: number;
  stayLimit: number;
  commissionRate: number;
  features: string;
}

interface ActiveSub {
  id: string;
  plan: Plan;
  status: string;
  startDate: string;
  endDate: string;
}

interface Stay {
  id: string;
  name: string;
}

interface Upgrade {
  id: string;
  stay: Stay;
  upgradeType: string;
  amountPaid: number;
  status: string;
  endDate: string;
}

export default function HostBilling() {
  const [activeSub, setActiveSub] = useState<ActiveSub | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [upgrades, setUpgrades] = useState<Upgrade[]>([]);
  const [stays, setStays] = useState<Stay[]>([]);
  const [loading, setLoading] = useState(true);

  // Upgrade form states
  const [selectedStayId, setSelectedStayId] = useState("");
  const [upgradeType, setUpgradeType] = useState("HOMEPAGE_BOOST");
  const [paying, setPaying] = useState(false);
  const [message, setMessage] = useState("");

  const fetchData = async () => {
    try {
      const billingRes = await fetch("/api/host/billing").then(res => res.json());
      const staysRes = await fetch("/api/host/stays").then(res => res.json()); // Assuming host stays GET endpoint exists or fallback

      if (billingRes.activeSubscription) {
        setActiveSub(billingRes.activeSubscription);
      }
      if (Array.isArray(billingRes.history)) {
        setHistory(billingRes.history);
      }
      if (Array.isArray(billingRes.listingUpgrades)) {
        setUpgrades(billingRes.listingUpgrades);
      }
      if (Array.isArray(staysRes)) {
        setStays(staysRes);
      } else if (staysRes && Array.isArray(staysRes.stays)) {
        setStays(staysRes.stays);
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

  const handlePurchaseUpgrade = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStayId) return;
    setPaying(true);
    setMessage("");

    const price = upgradeType === "HOMEPAGE_BOOST" ? 2500 : 1200;

    try {
      const res = await fetch("/api/host/listing-upgrades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stayId: selectedStayId,
          upgradeType,
          amountPaid: price,
        })
      });

      if (res.ok) {
        setMessage("Listing upgrade activated successfully!");
        setSelectedStayId("");
        fetchData();
      } else {
        const errData = await res.json();
        setMessage(errData.message || "Failed to purchase listing upgrade.");
      }
    } catch (err) {
      setMessage("An unexpected error occurred.");
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 text-neutral/50">
        Loading billing portal...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-16">
      <div>
        <h1 className="text-3xl font-serif text-neutral-800 mb-2">Billing & Upgrades</h1>
        <p className="text-neutral-500">Review your subscription plan, property listing limits, and upgrade active listings.</p>
      </div>

      {/* Subscription Plans Banner */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full uppercase font-bold tracking-wider">
              Current Plan
            </span>
            {activeSub?.plan?.name === "Signature Exclusive" && (
              <span className="text-xs bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full uppercase font-bold tracking-wider">
                Signature Tier
              </span>
            )}
          </div>
          <h2 className="text-2xl font-serif text-neutral-800">
            {activeSub ? activeSub.plan.name : "Basic Plan"}
          </h2>
          <p className="text-sm text-neutral-500 mt-2">
            {activeSub 
              ? `Your active subscription has a commission override rate of ${(activeSub.plan.commissionRate * 100).toFixed(0)}%.`
              : "You are on the default Basic plan with a standard 15% platform commission."}
          </p>
          {activeSub && (
            <p className="text-xs text-neutral-400 mt-1">
              Active from {new Date(activeSub.startDate).toLocaleDateString()} to {new Date(activeSub.endDate).toLocaleDateString()}
            </p>
          )}
        </div>
        <div className="text-left md:text-right bg-neutral-50 p-6 rounded-xl border border-neutral-100 w-full md:w-auto">
          <p className="text-xs text-neutral-500">Monthly Cost</p>
          <p className="text-3xl font-light text-neutral-800 mt-1">
            ₹{activeSub ? activeSub.plan.price.toLocaleString() : "0"}
          </p>
          <p className="text-[10px] text-neutral-400 mt-2">
            Listing Quota: {stays.length} / {activeSub ? activeSub.plan.stayLimit : 2} Stays Used
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Listing Upgrades Purchase Box */}
        <div className="lg:col-span-1 bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm h-fit">
          <h3 className="text-lg font-serif text-neutral-800 mb-2 flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" /> Boost Stay Visibility
          </h3>
          <p className="text-xs text-neutral-500 mb-4">
            Feature your stay on our homepage banner or collection index for 30 days to maximize booking requests.
          </p>

          {message && (
            <p className="text-xs p-3 bg-primary/5 text-primary rounded-xl mb-4 font-medium border border-primary/10">
              {message}
            </p>
          )}

          <form onSubmit={handlePurchaseUpgrade} className="space-y-4">
            <div>
              <label className="text-xs text-neutral-600 block mb-1">Select Property</label>
              <select
                value={selectedStayId}
                onChange={(e) => setSelectedStayId(e.target.value)}
                required
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2.5 text-neutral-800 text-sm focus:border-primary focus:outline-none"
              >
                <option value="">-- Choose Stay --</option>
                {stays.map(stay => (
                  <option key={stay.id} value={stay.id}>{stay.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-neutral-600 block mb-1">Boost Type</label>
              <select
                value={upgradeType}
                onChange={(e) => setUpgradeType(e.target.value)}
                required
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2.5 text-neutral-800 text-sm focus:border-primary focus:outline-none"
              >
                <option value="HOMEPAGE_BOOST">Homepage Banner Spotlight (₹2,500/mo)</option>
                <option value="COLLECTION_HIGHLIGHT">Collection Grid Placement (₹1,200/mo)</option>
              </select>
            </div>

            <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100 space-y-1">
              <div className="flex justify-between text-xs text-neutral-500">
                <span>Subtotal</span>
                <span>{upgradeType === "HOMEPAGE_BOOST" ? "₹2,500" : "₹1,200"}</span>
              </div>
              <div className="flex justify-between text-xs text-neutral-500">
                <span>GST (18%)</span>
                <span>{upgradeType === "HOMEPAGE_BOOST" ? "₹450" : "₹216"}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-neutral-800 pt-1 border-t border-neutral-200">
                <span>Total Amount</span>
                <span>{upgradeType === "HOMEPAGE_BOOST" ? "₹2,950" : "₹1,416"}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={paying || !selectedStayId}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 rounded-xl text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {paying ? "Processing payment..." : "Pay & Activate Boost"}
            </button>
          </form>
        </div>

        {/* Upgrades List & Subscription History */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Upgrades */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-serif text-neutral-800 mb-4">Active Stay Visibility Boosts</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-neutral-600">
                <thead className="bg-neutral-50 text-neutral-500 uppercase text-[10px] tracking-wider border-b border-neutral-100">
                  <tr>
                    <th className="p-3 font-semibold">Stay</th>
                    <th className="p-3 font-semibold">Boost Type</th>
                    <th className="p-3 font-semibold">Valid Until</th>
                    <th className="p-3 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {upgrades.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-neutral-400">No active visibility upgrades.</td>
                    </tr>
                  ) : (
                    upgrades.map((up) => (
                      <tr key={up.id}>
                        <td className="p-3 font-medium text-neutral-800">{up.stay?.name}</td>
                        <td className="p-3 text-xs capitalize">{up.upgradeType.replace("_", " ").toLowerCase()}</td>
                        <td className="p-3 text-xs">{new Date(up.endDate).toLocaleDateString()}</td>
                        <td className="p-3 text-right">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] uppercase font-bold ${
                            up.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-neutral-100 text-neutral-500"
                          }`}>
                            {up.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Billing History */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-serif text-neutral-800 mb-4">Plan History & Invoices</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-neutral-600">
                <thead className="bg-neutral-50 text-neutral-500 uppercase text-[10px] tracking-wider border-b border-neutral-100">
                  <tr>
                    <th className="p-3 font-semibold">Plan Name</th>
                    <th className="p-3 font-semibold">Cost</th>
                    <th className="p-3 font-semibold">Period</th>
                    <th className="p-3 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {history.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-neutral-400">No plan history records found.</td>
                    </tr>
                  ) : (
                    history.map((sub) => (
                      <tr key={sub.id}>
                        <td className="p-3 font-medium text-neutral-800">{sub.plan?.name}</td>
                        <td className="p-3 text-xs">₹{sub.plan?.price.toLocaleString()}</td>
                        <td className="p-3 text-xs text-neutral-500">
                          {new Date(sub.startDate).toLocaleDateString()} - {new Date(sub.endDate).toLocaleDateString()}
                        </td>
                        <td className="p-3 text-right">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${
                            sub.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-neutral-100 text-neutral-500"
                          }`}>
                            {sub.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
