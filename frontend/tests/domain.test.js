import test from 'node:test'
import assert from 'node:assert/strict'
import { assertRole, EVENT_STATUSES, PASS_STATUSES, ROLES } from '../src/services/domain.js'

test('domain roles and statuses are explicit',()=>{assert.ok(ROLES.includes('faculty'));assert.ok(PASS_STATUSES.includes('Revoked'));assert.ok(EVENT_STATUSES.includes('Completed'))})
test('unsupported roles fail closed',()=>assert.throws(()=>assertRole('superuser'),/Unsupported role/))
