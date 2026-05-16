import { useEffect, useState } from "react";
import axios from "../api/axios";
import LeadTable from "../components/LeadTable";

const Dashboard = () => {
  const [leads, setLeads] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLeads();
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchLeads = async () => {
    const res = await axios.get(`/leads?search=${search}`);
    setLeads(res.data.data);
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">
        Smart Leads Dashboard
      </h1>

      <input
        className="border p-2 mb-4"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <LeadTable leads={leads} />
    </div>
  );
};

export default Dashboard;