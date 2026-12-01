
import { useState } from "react"
import { useParams, Navigate } from "react-router-dom"

import ApplicantInformation from "../components/applications/details/ApplicantInformation"
import ApplicationProgrammeInformation from "../components/applications/details/ApplicationProgrammeInformation"
import ApplicationReview from "../components/applications/details/ApplicationReview"
import ApplicationTimeline from "../components/applications/details/ApplicationTimeline"

import { applicationsData } from "../data/applicationsData"
import ApplicationDetailsHeader from "../components/applications/details/ApplicationDetailsHeader"

const ApplicationDetailsPage = () => {
  const { applicationSlug } = useParams()

  const [application, setApplication] = useState(() => {
    return applicationsData.find(
      (item) => item.slug === applicationSlug
    )
  })

  const [history, setHistory] = useState(() => {
    if (!application?.submittedAt) return []

    return [
      {
        id: "submission",
        status: "submitted",
        date: application.submittedAt,
        performedBy: "Applicant",
      },
    ]
  })

  if (!application) {
    return <Navigate to="/admin/applications" replace />
  }

  const handleSaveReview = (reviewData) => {
    const statusChanged = application.status !== reviewData.status

    setApplication((previous) => ({
      ...previous,
      status: reviewData.status,
      reviewNotes: reviewData.reviewNotes,
    }))

    if (statusChanged) {
      setHistory((previous) => [
        {
          id: `event-${Date.now()}`,
          status: reviewData.status,
          date: new Date().toISOString(),
          performedBy: "Admin",
        },
        ...previous,
      ])
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <ApplicationDetailsHeader application={application} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <ApplicantInformation application={application} />

          <ApplicationProgrammeInformation
            application={application}
          />

          <ApplicationTimeline history={history} />
        </div>

        <div className="space-y-6">
          <ApplicationReview
            application={application}
            onSave={handleSaveReview}
          />
        </div>
      </div>
    </div>
  )
}

export default ApplicationDetailsPage
