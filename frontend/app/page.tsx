import { Suspense } from "react";
import Link from "next/link";
import { revalidatePath } from "next/cache";

type ApplicationStatus = "SAVED" | "APPLIED" | "INTERVIEW" | "OFFER" | "REJECTED" | "GHOSTED";

type JobApplication = {
  id: number;
  company: string;
  position: string;
  jobUrl: string | null;
  notes: string | null;
  bookmarked: boolean;
  status: ApplicationStatus;
  dateApplied: string | null;
  lastResponseDate: string | null;
};

async function deleteJobApplication(formData: FormData) {
  "use server";

  const id = formData.get("id");
  const response = await fetch(`http://localhost:8080/api/applications/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Could not delete the job application");
  }
  revalidatePath("/");
}

async function JobApplicationList() {
  const response = await fetch("http://localhost:8080/api/applications", {
    cache: "no-store",
  });
  const jobApplications: JobApplication[] = await response.json();

  if (jobApplications.length === 0) {
    return <p className="mt-6">No Job Applications yet.</p>;
  }

  return (
      <ul className="mt-6 space-y-2">
        {jobApplications.map((jobApplication) => (
            <li key={jobApplication.id} className="flex items-center justify-between gap-4 rounded border p-4">
              <span>{jobApplication.position} - {jobApplication.company}</span>
              <div className="flex shrink-0 items-center gap-4">
                <span>{jobApplication.status}</span>
                <form action={deleteJobApplication}>
                  <input type="hidden" name="id" value={jobApplication.id} />
                  <button type="submit" className="text-red-600">Delete</button>
                </form>
              </div>
            </li>
        ))}
      </ul>
  );
}

export default function Home() {
  return (
      <main className="mx-auto max-w-4xl p-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Job Applications</h1>
          <Link href="/applications/new" className="rounded bg-blue-600 px-4 py-2 text-white">
            Add Job Application
          </Link>
        </div>
        <Suspense fallback={<p>Loading...</p>}>
          <JobApplicationList />
        </Suspense>
      </main>
  );
}