export const TRUST_STATUS = Object.freeze({
  VALID: 'VALID', INVALID_TOKEN: 'INVALID_TOKEN', EXPIRED: 'EXPIRED', REVOKED: 'REVOKED',
  NOT_APPROVED: 'NOT_APPROVED', DUPLICATE: 'DUPLICATE', LOCATION_MISMATCH: 'LOCATION_MISMATCH',
  SESSION_CLOSED: 'SESSION_CLOSED', NOT_REGISTERED: 'NOT_REGISTERED'
})

const result = (status, recordId, verificationType, actionTaken, reason) => ({
  status, reason, timestamp: new Date().toISOString(), recordId, verificationType, actionTaken
})

export function validateCampusTrust(input = {}) {
  const { token, recordId = 'unknown', verificationType = 'ACCESS', approved = true, expiresAt,
    revoked = false, duplicate = false, location = {}, session = {}, registered = true } = input
  if (!token) return result(TRUST_STATUS.INVALID_TOKEN, recordId, verificationType, 'REJECT', 'Token is missing')
  if (revoked) return result(TRUST_STATUS.REVOKED, recordId, verificationType, 'REJECT', 'Credential was revoked')
  if (expiresAt && Date.now() > new Date(expiresAt).getTime()) return result(TRUST_STATUS.EXPIRED, recordId, verificationType, 'REJECT', 'Credential has expired')
  if (!approved) return result(TRUST_STATUS.NOT_APPROVED, recordId, verificationType, 'REJECT', 'Approval is required')
  if (duplicate) return result(TRUST_STATUS.DUPLICATE, recordId, verificationType, 'IGNORE', 'This action was already recorded')
  if (location.required && !location.available) return result(TRUST_STATUS.LOCATION_MISMATCH, recordId, verificationType, 'REJECT', 'Location permission is unavailable')
  if (location.required && location.distanceMeters > location.radiusMeters) return result(TRUST_STATUS.LOCATION_MISMATCH, recordId, verificationType, 'REJECT', 'Outside the configured campus boundary')
  if (session.required && (!session.open || (session.closesAt && Date.now() > new Date(session.closesAt).getTime()))) return result(TRUST_STATUS.SESSION_CLOSED, recordId, verificationType, 'REJECT', 'Attendance session is closed')
  if (!registered) return result(TRUST_STATUS.NOT_REGISTERED, recordId, verificationType, 'REJECT', 'Registration was not found')
  return result(TRUST_STATUS.VALID, recordId, verificationType, 'ALLOW', 'All campus trust checks passed')
}

export function campusDistanceMeters(a, b) {
  if (!a || !b) return null
  const rad = Math.PI / 180; const dLat = (b.lat - a.lat) * rad; const dLon = (b.lon - a.lon) * rad
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2
  return 6371000 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))
}
