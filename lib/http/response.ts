export function ok<T>(data: T, message = "ok") {
  return Response.json({ success: true, data, message });
}
