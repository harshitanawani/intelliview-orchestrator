"use client";

import { useMemo, useState } from "react";

const AUDIT_LOGS = [
  {
    id: 1,
    user: "abhinav@gmail.com",
    action: "interview_started",
    timestamp: "2026-08-09T08:00:00",
    details: {
      interview_id: "INT-123",
    },
  },
  {
    id: 2,
    user: "rahul@gmail.com",
    action: "settings_updated",
    timestamp: "2026-08-09T08:05:00",
    details: {
      setting: "duration",
    },
  },
  {
    id: 3,
    user: "abhinav@gmail.com",
    action: "interview_started",
    timestamp: "2026-08-09T08:10:00",
    details: {
      interview_id: "INT-124",
    },
  },
];

export default function AuditPage() {
  const [search, setSearch] = useState("");

  const filteredLogs = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return AUDIT_LOGS;
    }

    return AUDIT_LOGS.filter(
      (log) =>
        log.user.toLowerCase().includes(query) ||
        log.action.toLowerCase().includes(query)
    );
  }, [search]);

  return (
    <main className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-100">
            Audit Logs
          </h1>

          <p className="mt-1 text-sm text-zinc-500">
            View important actions performed by users.
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by user or action..."
          className="w-64 rounded-md border border-border bg-bg-card px-3 py-2 text-sm text-zinc-200 outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-bg-card">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border">
            <tr>
              <th className="px-4 py-3 font-medium text-zinc-400">
                User
              </th>

              <th className="px-4 py-3 font-medium text-zinc-400">
                Action
              </th>

              <th className="px-4 py-3 font-medium text-zinc-400">
                Timestamp
              </th>

              <th className="px-4 py-3 font-medium text-zinc-400">
                Details
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredLogs.map((log) => (
              <tr
                key={log.id}
                className="border-b border-border last:border-b-0"
              >
                <td className="px-4 py-3 text-zinc-200">
                  {log.user}
                </td>

                <td className="px-4 py-3 text-zinc-200">
                  {log.action}
                </td>

                <td className="px-4 py-3 text-zinc-400">
                  {new Date(log.timestamp).toLocaleString()}
                </td>

                <td className="px-4 py-3 text-zinc-400">
                  {JSON.stringify(log.details)}
                </td>
              </tr>
            ))}

            {filteredLogs.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-8 text-center text-zinc-500"
                >
                  No audit logs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}