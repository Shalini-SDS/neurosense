export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

async function handle<T>(res: Response): Promise<T> {
	if (!res.ok) {
		const text = await res.text();
		throw new Error(`API ${res.status}: ${text}`);
	}
	return (await res.json()) as T;
}

export async function getHealth() {
	const res = await fetch(`${API_BASE}/health`, { cache: "no-store" });
	return handle<{ status: string; service: string }>(res);
}

export type Patient = { id: string; name: string; age: number; risk_level: string };
export async function getPatients() {
	const res = await fetch(`${API_BASE}/v1/patients`, { cache: "no-store" });
	return handle<{ patients: Patient[] }>(res);
}

export async function demoPredict(modality: string) {
	const res = await fetch(`${API_BASE}/v1/predictions/demo`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ modality })
	});
	return handle<{ risk_score: number; stage: string; explanation: string }>(res);
}


