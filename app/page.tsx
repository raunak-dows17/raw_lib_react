// app/page.tsx - UPDATED DASHBOARD
"use client";
import { useEffect, useState } from "react";
import Card from "../components/Card";
import StatCard from "../components/StatCard";
import AdminToggle from "../components/AdminToggle";
import Footer from "../components/Footer";
import { Icons } from "../components/Icons";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function Dashboard() {
  const { data: announcements } = useSWR("/api/announcements", fetcher);
  const { data: complaints } = useSWR("/api/complaints", fetcher);
  const { data: payments } = useSWR("/api/payments", fetcher);
  const [mounted, setMounted] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const stats = {
    announcements: announcements?.length || 0,
    openComplaints: complaints?.filter((c: any) => c.status !== "Resolved").length || 0,
    payments: payments?.length || 0,
    resolvedThisMonth: complaints?.filter((c: any) =>
      c.status === "Resolved" &&
      new Date(c.date).getMonth() === new Date().getMonth()
    ).length || 0,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 pt-32 lg:pt-28 space-y-6 lg:space-y-8 animate-fade-in-up">
        {/* Header with Admin Toggle */}
        <div className="px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div className="text-center lg:text-left space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Society Dashboard
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
                Manage your community life with elegance and efficiency
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <AdminToggle />
            </div>
          </div>
        </div>

        {/* Stats Grid - FIXED MICROCOPY */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 px-4 sm:px-6 max-w-7xl mx-auto">
          <StatCard
            title="Unread Notices"
            value={stats.announcements}
            icon={<Icons.Announcement />}
            trend={12}
            color="gold"
          />
          <StatCard
            title="Open Complaints"
            value={stats.openComplaints}
            icon={<Icons.Alert />}
            trend={-5}
            color="red"
          />
          <StatCard
            title="Payments This Month"
            value={stats.payments}
            icon={<Icons.Payment />}
            trend={8}
            color="green"
          />
          <StatCard
            title="Resolved Tickets"
            value={stats.resolvedThisMonth}
            icon={<Icons.Check />}
            trend={15}
            color="blue"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8 px-4 sm:px-6 max-w-7xl mx-auto">
          {/* Announcements */}
          <Card gradient className="min-h-[400px]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
                Latest Announcements
              </h3>
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                <Icons.Announcement />
              </div>
            </div>

            <div className="space-y-4">
              {announcements?.slice(0, 3).map((announcement: any, index: number) => (
                <div
                  key={announcement.id}
                  className="p-4 rounded-xl bg-white/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 hover:border-primary/30 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">
                        {announcement.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-2">
                        {announcement.body}
                      </p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                          {new Date(announcement.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Complaints & Quick Actions */}
          <div className="space-y-6 lg:space-y-8">
            <Card className="min-h-[250px]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
                  Recent Complaints
                </h3>
                <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
                  <Icons.Alert />
                </div>
              </div>

              <div className="space-y-3">
                {complaints?.slice(0, 3).map((complaint: any, index: number) => (
                  <div
                    key={complaint.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border border-red-100 dark:border-red-800/30 gap-2"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 dark:text-white truncate">
                        {complaint.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">
                        {complaint.body}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium flex-shrink-0 ${complaint.status === "Resolved"
                      ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                      : complaint.status === "In Progress"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                        : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                      }`}>
                      {complaint.status}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card gradient className="min-h-[120px]">
              <h3 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-4">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 rounded-xl bg-white/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 hover:border-primary hover:bg-primary/10 transition-all duration-300 group text-center">
                  <div className="mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Icons.Alert />
                  </div>
                  <span className="block text-sm font-medium mt-1">New Complaint</span>
                </button>
                <button className="p-3 rounded-xl bg-white/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 hover:border-green-500 hover:bg-green-500/10 transition-all duration-300 group text-center">
                  <div className="mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Icons.Payment />
                  </div>
                  <span className="block text-sm font-medium mt-1">Pay Now</span>
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
