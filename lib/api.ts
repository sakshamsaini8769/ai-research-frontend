const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

// -------------------------
// Research
// -------------------------

export async function generateResearch(topic: string) {
  const res = await fetch(`${API_URL}/research`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      topic,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to generate research.");
  }

  return res.json();
}

// -------------------------
// Edit Report
// -------------------------

export async function editReport(
  report: string,
  instruction: string
) {
  const res = await fetch(`${API_URL}/edit-report`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      report,
      instruction,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to edit report.");
  }

  return res.json();
}

// -------------------------
// Voice Assistant
// -------------------------

export async function askVoice(prompt: string) {
  const res = await fetch(`${API_URL}/voice`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt,
    }),
  });

  if (!res.ok) {
    throw new Error("Voice request failed.");
  }

  return res.json();
}

// -------------------------
// Explain
// -------------------------

export async function explainTopic(prompt: string) {
  const res = await fetch(`${API_URL}/voice/explain`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt,
    }),
  });

  if (!res.ok) {
    throw new Error("Explain request failed.");
  }

  return res.json();
}

// -------------------------
// Summarize
// -------------------------

export async function summarizeText(prompt: string) {
  const res = await fetch(`${API_URL}/voice/summarize`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt,
    }),
  });

  if (!res.ok) {
    throw new Error("Summarize request failed.");
  }

  return res.json();
}

// -------------------------
// History
// -------------------------

export async function getHistory() {
  const res = await fetch(`${API_URL}/history`);

  if (!res.ok) {
    throw new Error("Failed to load history.");
  }

  return res.json();
}

// -------------------------
// Delete History
// -------------------------

export async function deleteHistory(index: number) {
  const res = await fetch(`${API_URL}/history/${index}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete history.");
  }

  return res.json();
}