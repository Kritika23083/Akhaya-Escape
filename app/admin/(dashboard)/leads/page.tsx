"use client";

import React, { useState, useEffect } from "react";
import { Plus, Check, Settings, Award, Phone, Mail, MapPin, User, ChevronRight, Sliders, ArrowUpRight } from "lucide-react";

interface PropertyLead {
  id: string;
  propertyName: string;
  ownerName: string;
  email: string;
  phone: string;
  location: string;
  propertyType: string;
  vibe?: string | null;
  source: string;
  status: string;
  score: number;
  notes?: string | null;
  createdAt: string;
}

interface PartnershipLead {
  id: string;
  partnerName: string;
  contactPerson: string;
  email: string;
  phone: string;
  partnershipType: string;
  status: string;
  notes?: string | null;
  createdAt: string;
}

export default function LeadsPage() {
  const [activeTab, setActiveTab] = useState<"property" | "partnership">("property");
  const [propertyLeads, setPropertyLeads] = useState<PropertyLead[]>([]);
  const [partnershipLeads, setPartnershipLeads] = useState<PartnershipLead[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal forms
  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [selectedPropertyLead, setSelectedPropertyLead] = useState<PropertyLead | null>(null);
  
  // Property Lead fields
  const [propName, setPropName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [propType, setPropType] = useState("");
  const [vibe, setVibe] = useState("");
  const [source, setSource] = useState("OUTREACH");
  const [propStatus, setPropStatus] = useState("NEW");
  const [score, setScore] = useState(50);
  const [notes, setNotes] = useState("");

  const [showPartnershipModal, setShowPartnershipModal] = useState(false);
  const [selectedPartnershipLead, setSelectedPartnershipLead] = useState<PartnershipLead | null>(null);

  // Partnership Lead fields
  const [partnerName, setPartnerName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [partEmail, setPartEmail] = useState("");
  const [partPhone, setPartPhone] = useState("");
  const [partType, setPartType] = useState("CONCIERGE");
  const [partStatus, setPartStatus] = useState("NEW");
  const [partNotes, setPartNotes] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const [propRes, partRes] = await Promise.all([
        fetch("/api/admin/property-leads").then(res => res.json()),
        fetch("/api/admin/partnerships").then(res => res.json())
      ]);

      if (Array.isArray(propRes)) setPropertyLeads(propRes);
      if (Array.isArray(partRes)) setPartnershipLeads(partRes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handlePropertySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      propertyName: propName,
      ownerName,
      email,
      phone,
      location,
      propertyType: propType,
      vibe: vibe || undefined,
      source,
      status: propStatus,
      score: Number(score),
      notes: notes || undefined
    };

    try {
      let res;
      if (selectedPropertyLead) {
        res = await fetch(`/api/admin/property-leads/${selectedPropertyLead.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch("/api/admin/property-leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }

      if (res.ok) {
        setShowPropertyModal(false);
        setSelectedPropertyLead(null);
        resetPropertyFields();
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePartnershipSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      partnerName,
      contactPerson,
      email: partEmail,
      phone: partPhone,
      partnershipType: partType,
      status: partStatus,
      notes: partNotes || undefined
    };

    try {
      let res;
      if (selectedPartnershipLead) {
        res = await fetch(`/api/admin/partnerships/${selectedPartnershipLead.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch("/api/admin/partnerships", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }

      if (res.ok) {
        setShowPartnershipModal(false);
        setSelectedPartnershipLead(null);
        resetPartnershipFields();
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const resetPropertyFields = () => {
    setPropName("");
    setOwnerName("");
    setEmail("");
    setPhone("");
    setLocation("");
    setPropType("");
    setVibe("");
    setSource("OUTREACH");
    setPropStatus("NEW");
    setScore(50);
    setNotes("");
  };

  const resetPartnershipFields = () => {
    setPartnerName("");
    setContactPerson("");
    setPartEmail("");
    setPartPhone("");
    setPartType("CONCIERGE");
    setPartStatus("NEW");
    setPartNotes("");
  };

  const handleEditProperty = (lead: PropertyLead) => {
    setSelectedPropertyLead(lead);
    setPropName(lead.propertyName);
    setOwnerName(lead.ownerName);
    setEmail(lead.email);
    setPhone(lead.phone);
    setLocation(lead.location);
    setPropType(lead.propertyType);
    setVibe(lead.vibe || "");
    setSource(lead.source);
    setPropStatus(lead.status);
    setScore(lead.score);
    setNotes(lead.notes || "");
    setShowPropertyModal(true);
  };

  const handleEditPartnership = (lead: PartnershipLead) => {
    setSelectedPartnershipLead(lead);
    setPartnerName(lead.partnerName);
    setContactPerson(lead.contactPerson);
    setPartEmail(lead.email);
    setPartPhone(lead.phone);
    setPartType(lead.partnershipType);
    setPartStatus(lead.status);
    setPartNotes(lead.notes || "");
    setShowPartnershipModal(true);
  };

  const triggerExport = (type: "commissions" | "payouts" | "leads") => {
    window.open(`/api/admin/exports/${type}`, "_blank");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 text-neutral-400">
        Loading CRM records...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-light tracking-wide mb-2 text-white">CRM & Pipeline</h1>
          <p className="text-neutral-400">Track prospective property acquisitions and business/concierge partnerships.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => triggerExport("leads")}
            className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 border border-white/10 px-4 py-2 rounded-lg text-sm text-neutral-300 transition-colors mr-2"
          >
            Export CRM Leads <ArrowUpRight className="w-4 h-4" />
          </button>
          
          {activeTab === "property" ? (
            <button 
              onClick={() => { resetPropertyFields(); setSelectedPropertyLead(null); setShowPropertyModal(true); }}
              className="bg-white text-neutral-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-neutral-200 transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Property Lead
            </button>
          ) : (
            <button 
              onClick={() => { resetPartnershipFields(); setSelectedPartnershipLead(null); setShowPartnershipModal(true); }}
              className="bg-white text-neutral-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-neutral-200 transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Partnership Lead
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        {[
          { id: "property", name: "Property Acquisition CRM", icon: MapPin },
          { id: "partnership", name: "Partnership Pipeline", icon: User },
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

      {/* Property Leads CRM Tab */}
      {activeTab === "property" && (
        <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden">
          <table className="w-full text-left text-sm text-neutral-300">
            <thead className="bg-neutral-950 text-neutral-400 uppercase text-xs">
              <tr>
                <th className="p-4">Property & Owner</th>
                <th className="p-4">Contact Info</th>
                <th className="p-4">Source</th>
                <th className="p-4">Lead Score</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {propertyLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-neutral-500">No property leads recorded yet.</td>
                </tr>
              ) : (
                propertyLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <p className="font-semibold text-white">{lead.propertyName}</p>
                      <p className="text-xs text-neutral-400">Owner: {lead.ownerName}</p>
                      <p className="text-[10px] text-neutral-500">{lead.location} • {lead.propertyType}</p>
                    </td>
                    <td className="p-4 text-xs">
                      <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-neutral-500" /> {lead.email}</p>
                      <p className="flex items-center gap-1.5 mt-1"><Phone className="w-3.5 h-3.5 text-neutral-500" /> {lead.phone}</p>
                    </td>
                    <td className="p-4">
                      <span className="text-xs bg-white/5 border border-white/10 px-2 py-0.5 rounded text-neutral-300">
                        {lead.source}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className={`h-full ${
                              lead.score >= 80 ? "bg-emerald-400" :
                              lead.score >= 50 ? "bg-amber-400" :
                              "bg-red-400"
                            }`}
                            style={{ width: `${lead.score}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold">{lead.score}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-1 rounded text-xs uppercase font-bold ${
                        lead.status === "SIGNED" ? "bg-emerald-500/20 text-emerald-400" :
                        lead.status === "CONTRACT_SENT" ? "bg-amber-500/20 text-amber-400" :
                        lead.status === "VISITED" ? "bg-purple-500/20 text-purple-400" :
                        lead.status === "CONTACTED" ? "bg-blue-500/20 text-blue-400" :
                        lead.status === "ARCHIVED" ? "bg-red-500/20 text-red-400" :
                        "bg-neutral-500/20 text-neutral-400"
                      }`}>
                        {lead.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleEditProperty(lead)}
                        className="bg-white/10 hover:bg-white/20 text-white px-2.5 py-1 rounded text-xs transition-colors"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Partnership Pipeline Tab */}
      {activeTab === "partnership" && (
        <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden">
          <table className="w-full text-left text-sm text-neutral-300">
            <thead className="bg-neutral-950 text-neutral-400 uppercase text-xs">
              <tr>
                <th className="p-4">Partner Brand</th>
                <th className="p-4">Contact Info</th>
                <th className="p-4">Partnership Type</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {partnershipLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-neutral-500">No partnerships registered.</td>
                </tr>
              ) : (
                partnershipLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <p className="font-semibold text-white">{lead.partnerName}</p>
                      <p className="text-xs text-neutral-400">Contact: {lead.contactPerson}</p>
                    </td>
                    <td className="p-4 text-xs">
                      <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-neutral-500" /> {lead.email}</p>
                      <p className="flex items-center gap-1.5 mt-1"><Phone className="w-3.5 h-3.5 text-neutral-500" /> {lead.phone}</p>
                    </td>
                    <td className="p-4">
                      <span className="text-xs bg-white/5 border border-white/10 px-2 py-0.5 rounded text-neutral-300 uppercase font-medium">
                        {lead.partnershipType.replace("_", " ")}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-1 rounded text-xs uppercase font-bold ${
                        lead.status === "ACTIVE" ? "bg-emerald-500/20 text-emerald-400" :
                        lead.status === "PROPOSAL_SENT" ? "bg-amber-500/20 text-amber-400" :
                        lead.status === "IN_DISCUSSIONS" ? "bg-blue-500/20 text-blue-400" :
                        lead.status === "INACTIVE" ? "bg-red-500/20 text-red-400" :
                        "bg-neutral-500/20 text-neutral-400"
                      }`}>
                        {lead.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleEditPartnership(lead)}
                        className="bg-white/10 hover:bg-white/20 text-white px-2.5 py-1 rounded text-xs transition-colors"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Property Lead Modal */}
      {showPropertyModal && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
          <form onSubmit={handlePropertySubmit} className="bg-neutral-900 border border-white/10 rounded-xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-white">
              {selectedPropertyLead ? "Edit Property Lead" : "Add Property Lead"}
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Property Name</label>
                <input 
                  type="text" 
                  required
                  value={propName} 
                  onChange={(e) => setPropName(e.target.value)}
                  placeholder="e.g. Whispering Pines Villa"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Owner Name</label>
                <input 
                  type="text" 
                  required
                  value={ownerName} 
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Email</label>
                <input 
                  type="email" 
                  required
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. owner@gmail.com"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Phone</label>
                <input 
                  type="text" 
                  required
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2">
                <label className="text-xs text-neutral-400 block mb-1">Location</label>
                <input 
                  type="text" 
                  required
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Kasauli, Himachal Pradesh"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Property Type</label>
                <input 
                  type="text" 
                  required
                  value={propType} 
                  onChange={(e) => setPropType(e.target.value)}
                  placeholder="e.g. Villa"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Source</label>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                >
                  <option value="OUTREACH">Outreach</option>
                  <option value="INBOUND">Inbound</option>
                  <option value="REFERRAL">Referral</option>
                </select>
              </div>
              
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Status</label>
                <select
                  value={propStatus}
                  onChange={(e) => setPropStatus(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                >
                  <option value="NEW">New</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="VISITED">Visited</option>
                  <option value="CONTRACT_SENT">Contract Sent</option>
                  <option value="SIGNED">Signed</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-neutral-400 block mb-1">Vibe Style</label>
                <input 
                  type="text" 
                  value={vibe} 
                  onChange={(e) => setVibe(e.target.value)}
                  placeholder="e.g. Boho Rust"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-neutral-400 flex justify-between items-center mb-1">
                <span>Lead Acquisition Score</span>
                <span className="font-semibold">{score}/100</span>
              </label>
              <input 
                type="range" 
                min="0" 
                max="100"
                value={score} 
                onChange={(e) => setScore(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div>
              <label className="text-xs text-neutral-400 block mb-1">Internal Notes</label>
              <textarea 
                value={notes} 
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Details about site visit, commission negotiations, contract status..."
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
              <button 
                type="button" 
                onClick={() => setShowPropertyModal(false)}
                className="px-4 py-2 text-xs bg-neutral-800 text-neutral-400 hover:text-white rounded transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 text-xs bg-white text-neutral-950 font-semibold hover:bg-neutral-200 rounded transition-colors"
              >
                Save Lead
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Partnership Lead Modal */}
      {showPartnershipModal && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
          <form onSubmit={handlePartnershipSubmit} className="bg-neutral-900 border border-white/10 rounded-xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">
              {selectedPartnershipLead ? "Edit Partnership Lead" : "Add Partnership Lead"}
            </h3>
            
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Partner Brand / Name</label>
              <input 
                type="text" 
                required
                value={partnerName} 
                onChange={(e) => setPartnerName(e.target.value)}
                placeholder="e.g. Saffron Chefs Co."
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-neutral-400 block mb-1">Contact Person</label>
              <input 
                type="text" 
                required
                value={contactPerson} 
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder="e.g. Anjali Sharma"
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Email</label>
                <input 
                  type="email" 
                  required
                  value={partEmail} 
                  onChange={(e) => setPartEmail(e.target.value)}
                  placeholder="e.g. partner@domain.com"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Phone</label>
                <input 
                  type="text" 
                  required
                  value={partPhone} 
                  onChange={(e) => setPartPhone(e.target.value)}
                  placeholder="e.g. 9988776655"
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Partnership Type</label>
                <select
                  value={partType}
                  onChange={(e) => setPartType(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                >
                  <option value="CONCIERGE">Concierge Service</option>
                  <option value="SPONSOR">Brand Sponsor</option>
                  <option value="EXCLUSIVE_DEAL">Exclusive Deal</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-neutral-400 block mb-1">Pipeline Status</label>
                <select
                  value={partStatus}
                  onChange={(e) => setPartStatus(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
                >
                  <option value="NEW">New</option>
                  <option value="IN_DISCUSSIONS">In Discussions</option>
                  <option value="PROPOSAL_SENT">Proposal Sent</option>
                  <option value="ACTIVE">Active Partner</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs text-neutral-400 block mb-1">Proposal & Contract Notes</label>
              <textarea 
                value={partNotes} 
                onChange={(e) => setPartNotes(e.target.value)}
                rows={3}
                placeholder="Include chef rates, exclusive discount percentages, sponsorship fees..."
                className="w-full bg-neutral-950 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-white focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
              <button 
                type="button" 
                onClick={() => setShowPartnershipModal(false)}
                className="px-4 py-2 text-xs bg-neutral-800 text-neutral-400 hover:text-white rounded transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 text-xs bg-white text-neutral-950 font-semibold hover:bg-neutral-200 rounded transition-colors"
              >
                Save Partner
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
