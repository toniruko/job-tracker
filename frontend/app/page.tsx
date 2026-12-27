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

export default async function Home() {
  const response = await fetch("http://localhost:8080/api/applications", {
    cache: "no-store",
  });
  const applications: JobApplication[] = await response.json();

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-bold">Job Tracker</h1>
      <ul className="mt-6 space-y-2">
        {applications.map((application) => (
            <li key={application.id} className="flex justify-between rounded border p-4">
            {application.position} at {application.company}
              <span>{application.status}</span>
            </li>
        ))}
      </ul>
    </main>
  );
}
