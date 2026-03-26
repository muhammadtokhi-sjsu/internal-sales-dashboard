export default function Home() {
  const metrics = [
    { value: "1,248", label: "Active Users" },
    { value: "$12.4k", label: "MRR" },
    { value: "84%", label: "Retention" },
    { value: "24", label: "New Customers" },
  ];

  return (
    <div className="min-h-[calc(100vh-48px)] flex flex-col gap-6">
      {/* Top row: 4 metric cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white rounded-lg shadow-sm p-5">
            <div className="text-2xl font-bold">{m.value}</div>
            <div className="text-sm text-gray-500 mt-1">{m.label}</div>
          </div>
        ))}
      </section>

      {/* Middle: Chart card */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="text-lg font-semibold mb-4">Revenue (30 days)</div>
        <div className="h-56 w-full flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="transparent" />
            <path d="M0,140 L60,120 L120,110 L180,80 L240,90 L300,60 L360,70 L420,50 L480,60 L540,40 L600,30 L600,200 L0,200 Z" fill="url(#g)" />
            <path d="M0,140 L60,120 L120,110 L180,80 L240,90 L300,60 L360,70 L420,50 L480,60 L540,40 L600,30" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {/* axes */}
            <line x1="40" y1="10" x2="40" y2="180" stroke="#e6e6e6" />
            <line x1="40" y1="180" x2="590" y2="180" stroke="#e6e6e6" />
          </svg>
        </div>
      </section>

      {/* Bottom: Table card */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="text-lg font-semibold mb-4">Recent Orders</div>
        <div className="overflow-x-auto">
          <table className="w-full table-auto text-left">
            <thead>
              <tr className="text-sm text-gray-600 border-b">
                <th className="py-3 pr-6">Order</th>
                <th className="py-3 pr-6">Customer</th>
                <th className="py-3 pr-6">Date</th>
                <th className="py-3 pr-6">Amount</th>
                <th className="py-3 pr-6">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                ["#1023", "Acme Co.", "Mar 20, 2026", "$420.00", "Paid"],
                ["#1022", "Beta LLC", "Mar 18, 2026", "$199.00", "Pending"],
                ["#1021", "Gamma Inc.", "Mar 16, 2026", "$1,200.00", "Shipped"],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50">
                  <td className="py-4 pr-6">{row[0]}</td>
                  <td className="py-4 pr-6">{row[1]}</td>
                  <td className="py-4 pr-6">{row[2]}</td>
                  <td className="py-4 pr-6">{row[3]}</td>
                  <td className="py-4 pr-6 text-sm text-gray-600">{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
