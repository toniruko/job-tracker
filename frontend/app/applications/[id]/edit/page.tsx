import { Suspense } from "react";
import { JobApplication } from "@/app/types";


type PageProps = { params: Promise<{ id: string }> };

async function EditJobApplication({ params }: PageProps){
    const { id } = await params;
    const response = await fetch(`http://localhost:8080/api/applications/${id}`, {
        cache: "no-store",
    });
    const jobApplication: JobApplication = await response.json();

    return <p>{jobApplication.position} - {jobApplication.company}</p>;
}

export default function EditJobApplicationPage({ params }: PageProps) {
    return (
        <main className="mx-auto max-w-xl p-8">
            <h1 className="text-3xl font-bold">Edit Job Application</h1>
            <Suspense fallback={<p>Loading...</p>}>
                <EditJobApplication params={params} />
            </Suspense>
        </main>
    )
}