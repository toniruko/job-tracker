import { Suspense } from "react";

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

async function JobApplicationList() {
  const response = await fetch("http://localhost:8080/api/applications", {
    cache: "no-store",
  });
  const jobApplications: JobApplication[] = await response.json();

  return (
      <ul className="mt-6 space-y-2">
        {jobApplications.map((jobApplication) => (
            <li key={jobApplication.id} className="flex justify-between rounded border p-4">
              {jobApplication.position} at {jobApplication.company}
              <span>{jobApplication.status}</span>
            </li>
        ))}
      </ul>
  );
}

export default function Home() {
  return (
      <main className="mx-auto max-w-4xl p-8">
        <h1 className="text-3xl font-bold">Job Applications</h1>
        <Suspense fallback={<p>Loading...</p>}>
          <JobApplicationList />
        </Suspense>
      </main>
  );
}