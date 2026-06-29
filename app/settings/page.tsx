import { LayoutShell } from "@/components/layout-shell";
import { getProfile } from "@/lib/store";
import { saveProfileAction } from "@/app/settings/actions";
import { getViewer } from "@/lib/viewer";

export default async function SettingsPage() {
  const viewer = await getViewer();
  const profile = await getProfile(viewer.actor);

  return (
    <LayoutShell currentPath="/settings" viewer={viewer.chrome}>
      <div className="space-y-6">
        <section className="rounded-[2rem] border bg-white/85 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Onboarding</p>
          <h1 className="mt-3 text-4xl font-semibold text-ink">Profile and automation preferences</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            The form schema maps directly to the requested onboarding fields, resume parsing flow, and automation controls.
          </p>
        </section>
        <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <form action={saveProfileAction} className="rounded-3xl border bg-white/90 p-6 shadow-panel">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm text-slate-600">
                Full name
                <input name="name" defaultValue={profile.name} className="mt-2 w-full rounded-2xl border px-4 py-3" />
              </label>
              <label className="text-sm text-slate-600">
                Email
                <input name="email" defaultValue={profile.email} className="mt-2 w-full rounded-2xl border px-4 py-3" />
              </label>
              <label className="text-sm text-slate-600">
                Phone
                <input name="phone" defaultValue={profile.phone} className="mt-2 w-full rounded-2xl border px-4 py-3" />
              </label>
              <label className="text-sm text-slate-600">
                Location
                <input name="location" defaultValue={profile.location} className="mt-2 w-full rounded-2xl border px-4 py-3" />
              </label>
              <label className="text-sm text-slate-600">
                Years of experience
                <input
                  name="yearsOfExperience"
                  defaultValue={profile.yearsOfExperience}
                  className="mt-2 w-full rounded-2xl border px-4 py-3"
                />
              </label>
              <label className="text-sm text-slate-600">
                Salary range
                <input
                  name="salaryRange"
                  defaultValue={profile.salaryRange}
                  className="mt-2 w-full rounded-2xl border px-4 py-3"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm text-slate-600">
              Skills
              <input
                name="skills"
                defaultValue={profile.skills.join(", ")}
                className="mt-2 w-full rounded-2xl border px-4 py-3"
              />
            </label>
            <label className="mt-4 block text-sm text-slate-600">
              Desired roles
              <input
                name="desiredRoles"
                defaultValue={profile.desiredRoles.join(", ")}
                className="mt-2 w-full rounded-2xl border px-4 py-3"
              />
            </label>
            <label className="mt-4 block text-sm text-slate-600">
              Industries
              <input
                name="industries"
                defaultValue={profile.industries.join(", ")}
                className="mt-2 w-full rounded-2xl border px-4 py-3"
              />
            </label>
            <label className="mt-4 block text-sm text-slate-600">
              Notice period
              <input
                name="noticePeriod"
                defaultValue={profile.noticePeriod}
                className="mt-2 w-full rounded-2xl border px-4 py-3"
              />
            </label>
            <label className="mt-4 block text-sm text-slate-600">
              Resume text preview
              <textarea
                name="resumeText"
                defaultValue={profile.resumeText}
                rows={6}
                className="mt-2 w-full rounded-2xl border px-4 py-3"
              />
            </label>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="text-sm text-slate-600">
                Blacklist companies
                <input
                  name="blacklistCompanies"
                  defaultValue={profile.preferences.blacklistCompanies.join(", ")}
                  className="mt-2 w-full rounded-2xl border px-4 py-3"
                />
              </label>
              <label className="text-sm text-slate-600">
                Preferred job type
                <select
                  name="preferredJobType"
                  defaultValue={profile.preferences.preferredJobType}
                  className="mt-2 w-full rounded-2xl border px-4 py-3"
                >
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="onsite">Onsite</option>
                </select>
              </label>
              <label className="text-sm text-slate-600">
                Minimum match score
                <input
                  name="minMatchScore"
                  type="number"
                  defaultValue={profile.preferences.minMatchScore}
                  className="mt-2 w-full rounded-2xl border px-4 py-3"
                />
              </label>
              <label className="text-sm text-slate-600">
                Daily application limit
                <input
                  name="dailyApplicationLimit"
                  type="number"
                  defaultValue={profile.preferences.dailyApplicationLimit}
                  className="mt-2 w-full rounded-2xl border px-4 py-3"
                />
              </label>
            </div>
            <button type="submit" className="mt-6 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white">
              Save profile
            </button>
          </form>
          <aside className="rounded-3xl border bg-slateglass p-6 text-white shadow-panel">
            <p className="text-sm uppercase tracking-[0.18em] text-white/60">Automation Rules</p>
            <div className="mt-5 space-y-4">
              <div>
                <p className="text-sm text-white/70">Minimum match score</p>
                <p className="mt-1 text-2xl font-semibold">{profile.preferences.minMatchScore}</p>
              </div>
              <div>
                <p className="text-sm text-white/70">Daily application cap</p>
                <p className="mt-1 text-2xl font-semibold">{profile.preferences.dailyApplicationLimit}</p>
              </div>
              <div>
                <p className="text-sm text-white/70">Preferred mode</p>
                <p className="mt-1 text-2xl font-semibold capitalize">{profile.preferences.preferredJobType}</p>
              </div>
              <div>
                <p className="text-sm text-white/70">Blacklisted companies</p>
                <p className="mt-1 text-lg font-medium">{profile.preferences.blacklistCompanies.join(", ")}</p>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </LayoutShell>
  );
}
