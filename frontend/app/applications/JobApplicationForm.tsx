import Link from "next/link";

type JobApplicationFormProps = {
    action: (formData: FormData) => Promise<void>;
};

export default function JobApplicationForm({ action }: JobApplicationFormProps) {
    return (
        <form action={action} className="mt-6 space-y-4">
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
    );
}