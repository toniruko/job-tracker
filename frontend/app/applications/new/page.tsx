import { redirect } from "next/navigation";
import JobApplicationForm from "@/app/applications/JobApplicationForm";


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
        <main className="mx-auto max-w-xl p-8">
            <h1 className="text-3xl font-bold">New Job Application</h1>
            <JobApplicationForm action={createJobApplication} />
        </main>
    );
}