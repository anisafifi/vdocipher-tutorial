
export function getClientIp(headerList: Headers) {
    const xForwardedFor = headerList.get("x-forwarded-for");

    if (xForwardedFor) return xForwardedFor.split(",")[0].trim();

    return headerList.get("x-real-ip") || "Unknown IP";
}