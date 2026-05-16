type Props = {
  leads: any[];
};

const LeadTable = ({ leads }: Props) => {
  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Status</th>
          <th>Source</th>
        </tr>
      </thead>

      <tbody>
        {leads.map((lead, index) => (
          <tr key={index}>
            <td>{lead.name}</td>
            <td>{lead.email}</td>
            <td>{lead.status}</td>
            <td>{lead.source}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default LeadTable;