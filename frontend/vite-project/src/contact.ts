const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

export interface ContactPayload {
  name:        string;
  email:       string;
  projectType: string;
  message:     string;
}

export const submitContact = async (payload: ContactPayload): Promise<void> => {
  const res = await fetch(`${API_URL}/api/contact`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(payload),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error ?? "Failed to send message");
  }
};
