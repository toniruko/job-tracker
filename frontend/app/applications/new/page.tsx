import { redirect } from "next/navigation";
import Link from "next/link";


async function createJobApplication(formData: FormData) {
    "use server";

    const response = await fetch("http://localhost:8080/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            company: formData.get("company"),
            position: formData.get("position"),
            jobUrl: formData.get("jobUrl") || null,
            notes: formData.get("notes") || null,
            bookmarked: formData.get("bookmarked") === "on",
            status: formData.get("status"),
            dateApplied: formData.get("dateApplied") || null,
            lastResponseDate: formData.get("lastResponseDate") || null
        })
    });

    if (!response.ok) {
        throw new Error("Could not save the job application");
    }
    redirect("/");
}

export default function NewJobApplicationPage() {
    return (
        <form action={createJobApplication} className="mx-auto max-w-xl space-y-4 p-8">
            <h1 className="text-3xl font-bold">New Job Application</h1>
            <label className="block">
                Company
                <input name="company" required className="mt-1 w-full rounded border p-2" />
            </label>
            <label className="block">
                Position
                <input name="position" required className="mt-1 w-full rounded border p-2" />
            </label>
            <label className="block">
                Job URL
                <input name="jobUrl" type="url" className="mt-1 w-full rounded border p-2" />
            </label>
            <label className="block">
                Notes
                <textarea name="notes" rows={4} className="mt-1 w-full rounded border p-2" />
            </label>
            <label className="flex items-center gap-2">
                <input name="bookmarked" type="checkbox" />
                Save job for later
            </label>
            <label className="block">
                Job Status
                <select name="status" className="mt-1 w-full rounded border p-2">
                    <option value="SAVED">New Vacancy</option>
                    <option value="APPLIED">Already applied</option>
                    <option value="INTERVIEW">Got interviewed</option>
                    <option value="OFFER">Got an offer</option>
                    <option value="REJECTED">Got rejected</option>
                    <option value="GHOSTED">Got ghosted</option>
                </select>
            </label>
            <label className="block">
                Date Applied
                <input name="dateApplied" type="date" className="mt-1 w-full rounded border p-2" />
            </label>
            <label className="block">
                Last Response Date
                <input name="lastResponseDate" type="date" className="mt-1 w-full rounded border p-2" />
            </label>
            <div className="flex gap-2">
                <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">
                    Save
                </button>
                <Link href="/" className="px-4 py-2">
                    Cancel
                </Link>
            </div>
        </form>
    )
}