import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { adminApi } from "../../services/foundationApi"
import { getApiError } from "../../lib/api"
import ApplicantInformation from "../components/applications/details/ApplicantInformation"
import ApplicationProgrammeInformation from "../components/applications/details/ApplicationProgrammeInformation"
import ApplicationReview from "../components/applications/details/ApplicationReview"
import ApplicationTimeline from "../components/applications/details/ApplicationTimeline"
import ApplicationDetailsHeader from "../components/applications/details/ApplicationDetailsHeader"

const ApplicationDetailsPage = () => {
  const { applicationSlug } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [feedback, setFeedback] = useState({ type: "", text: "" })

  const { data, isPending, isError } = useQuery({
    queryKey: ["admin", "application", applicationSlug],
    queryFn: () => adminApi.getApplication(applicationSlug),
    enabled: Boolean(applicationSlug),
  })

  const reviewMutation = useMutation({
    mutationFn: adminApi.reviewApplication,
    onSuccess: () => {
      setFeedback({ type: "success", text: "Application review saved." })
      queryClient.invalidateQueries({
        queryKey: ["admin", "application", applicationSlug],
      })
      queryClient.invalidateQueries({ queryKey: ["admin", "applications"] })
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] })
    },
    onError: (err) => {
      setFeedback({
        type: "error",
        text: getApiError(err, "Failed to update application review."),
      })
    },
  })

  if (isPending) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center text-sm text-gray-400 shadow-sm">
        Loading application details...
      </div>
    )
  }

  const application = data?.application
  const history = data?.history || []

  if (isError || !application) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-navy">
          Application not found
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          The requested application record could not be found.
        </p>
        <button
          onClick={() => navigate("/admin/applications")}
          className="mt-5 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-dark-teal"
        >
          Back to Applications
        </button>
      </div>
    )
  }

  const handleSaveReview = (reviewData) => {
    setFeedback({ type: "", text: "" })
    reviewMutation.mutate({
      slug: applicationSlug,
      payload: reviewData,
    })
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <ApplicationDetailsHeader application={application} />

      {feedback.text && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.type === "error"
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
        >
          {feedback.text}
        </div>
      )}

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
            key={`${application.id}-${application.status}`}
            application={application}
            onSave={handleSaveReview}
            isSaving={reviewMutation.isPending}
          />
        </div>
      </div>
    </div>
  )
}

export default ApplicationDetailsPage
