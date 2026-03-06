const API_BASE = "http://localhost:3000/api/v1";
const WORKFLOW_ID = 1;
const USE_LIVE_API = false;

export const fetchWorkflow = async () => {
  if (USE_LIVE_API) {
    try {
      const res = await fetch(
        `${API_BASE}/feedback/workflow/full/${WORKFLOW_ID}`,
      );
      return await res.json();
    } catch (err) {
      return { success: false, message: "Failed to connect to API" };
    }
  }

  //QUESTIONS
  return {
    success: true,
    data: {
      steps: [
        {
          id: 1,
          title: "How was your overall experience?",
          subtitle: "Rate your journey from 1 to 5",
          field_type: "rating",
          is_required: true,
        },
        {
          id: 2,
          title: "Which platform did you use?",
          subtitle: "Select all that apply",
          field_type: "checkbox",
          is_required: true,
          options: [
            { id: 10, option_text: "Google Meet" },
            { id: 11, option_text: "Zoom" },
            { id: 12, option_text: "MS Teams" },
          ],
        },
        {
          id: 3,
          title: "Did the recruiter explain the role clearly?",
          field_type: "radio",
          is_required: true,
          options: [
            { id: 20, option_text: "Extremely Clear" },
            { id: 21, option_text: "Not Clear" },
          ],
        },
        {
          id: 4,
          title: "Did you face any technical difficulties?",
          subtitle: "If yes, please describe",
          field_type: "radio_textarea",
          is_required: true,
          options: [
            { id: 30, option_text: "Yes, I had issues" },
            { id: 31, option_text: "No issues encountered" },
          ],
        },
        {
          id: 5,
          title: "How likely are you to recommend AbleWorks?",
          field_type: "nps",
          is_required: true,
        },
        {
          id: 6,
          title: "Any additional feedback?",
          field_type: "textarea",
          is_required: false,
        },
      ],
    },
  };
};

export const submitFeedback = async (payload) => {
  if (USE_LIVE_API) {
    const res = await fetch(`${API_BASE}/feedback/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await res.json();
  }
  console.log("Mock Submission Payload:", payload);
  return { success: true };
};
