import test from 'node:test';import assert from 'node:assert/strict';import {requireRole} from './auth.js'
const event=(role)=>({requestContext:{authorizer:{jwt:{claims:{sub:'user-1',role}}}}})
test('authorizes an allowed role',()=>assert.deepEqual(requireRole(event('admin'),['admin']),{sub:'user-1',role:'admin'}))
test('rejects a missing role',()=>assert.throws(()=>requireRole({},['admin']),/Forbidden/))
test('rejects a disallowed role',()=>assert.throws(()=>requireRole(event('student'),['admin']),/Forbidden/))
