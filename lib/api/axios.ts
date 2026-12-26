// lib/api/axios.ts
import axios from "axios";

export const api = axios.create({
  // حط العنوان الحقيقي في NEXT_PUBLIC_API_URL جوه .env.local
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ??
    "https://repent-bonanza-alto.ngrok-free.dev/api/auth",
  timeout: 15_000,
  withCredentials: true, // عشان الـ httpOnly cookie يتبعت مع كل request
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true", // مهم مع ngrok عشان يتخطى صفحة التحذير
  },
});
