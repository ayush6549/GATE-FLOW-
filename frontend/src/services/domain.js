export const ROLES = Object.freeze(['student','security','organizer','faculty','admin'])
export const PASS_STATUSES = Object.freeze(['Pending','Approved','Rejected','Expired','Revoked'])
export const EVENT_STATUSES = Object.freeze(['Draft','Open','Live','Completed','Cancelled'])
export function assertRole(role){if(!ROLES.includes(role))throw new Error(`Unsupported role: ${role}`);return role}
export function assertRecord(value,name){if(!value||typeof value!=='object')throw new Error(`${name} must be an object`);return value}
