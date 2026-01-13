import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function apiResponse<T>(data: T, status: number = 200) {
  return Response.json({ success: true, data }, { status });
}

export function apiError(message: string, status: number = 500, code?: string) {
  return Response.json(
    {
      success: false,
      error: { message, code },
    },
    { status }
  );
}
