import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { pricingPlans, leads } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

async function getData() {
  const cookieStore = await cookies();
  const auth = cookieStore.get("wevnix_admin");
  
  if (!auth) {
    redirect("/admin/login");
  }
  
  try {
    const [plans, recentLeads] = await Promise.all([
      db.select().from(pricingPlans).orderBy(pricingPlans.sortOrder),
      db.select().from(leads).orderBy(desc(leads.createdAt)).limit(10),
    ]);
    return { plans, recentLeads };
  } catch {
    return { plans: [], recentLeads: [] };
  }
}

export default async function AdminPage() {
  const { plans, recentLeads } = await getData();
  
  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Manage pricing and view leads</p>
          </div>
          <form action={async () => { "use server"; const c = await cookies(); c.delete("wevnix_admin"); redirect("/"); }}>
            <button className="text-sm px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900">Sign out</button>
          </form>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="rounded-[20px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
              <div className="p-5 border-b border-zinc-200 dark:border-zinc-800">
                <h2 className="font-semibold">Pricing Plans</h2>
              </div>
              <div className="divide-y divide-zinc-100 dark:divide-zinc-900">
                {plans.length === 0 ? (
                  <div className="p-8 text-center text-sm text-zinc-500">No plans yet. They will appear after database seeding.</div>
                ) : (
                  plans.map((plan) => (
                    <div key={plan.id} className="p-4 flex items-center justify-between">
                      <div>
                        <div className="font-medium">{plan.nameEn}</div>
                        <div className="text-xs text-zinc-500">৳{plan.priceBdt.toLocaleString()} • {plan.slug}</div>
                      </div>
                      <div className={`text-xs px-2 py-1 rounded-full ${plan.active ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400" : "bg-zinc-100 text-zinc-600"}`}>
                        {plan.active ? "Active" : "Draft"}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div>
            <div className="rounded-[20px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
              <div className="p-5 border-b border-zinc-200 dark:border-zinc-800">
                <h2 className="font-semibold">Recent Leads</h2>
              </div>
              <div className="divide-y divide-zinc-100 dark:divide-zinc-900 max-h-[400px] overflow-auto">
                {recentLeads.length === 0 ? (
                  <div className="p-6 text-center text-sm text-zinc-500">No leads yet</div>
                ) : (
                  recentLeads.map((lead) => (
                    <div key={lead.id} className="p-4">
                      <div className="font-medium text-sm">{lead.name}</div>
                      <div className="text-xs text-zinc-500">{lead.phone} • {lead.service || "General"}</div>
                      <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">{lead.message}</div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-6 p-5 rounded-[20px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
              <h3 className="font-medium text-sm mb-2">Quick stats</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-zinc-600">Total leads</span><span className="font-medium">{recentLeads.length}</span></div>
                <div className="flex justify-between"><span className="text-zinc-600">Active plans</span><span className="font-medium">{plans.filter(p => p.active).length}</span></div>
                <div className="flex justify-between"><span className="text-zinc-600">Payments</span><span className="font-medium">bKash, Nagad</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}