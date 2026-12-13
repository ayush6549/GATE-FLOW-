import test from 'node:test';import assert from 'node:assert/strict';import {validateCampusTrust,TRUST_STATUS} from './campusTrust.js'
test('rejects missing tokens',()=>assert.equal(validateCampusTrust({}).status,TRUST_STATUS.INVALID_TOKEN))
test('rejects expired approved credentials',()=>assert.equal(validateCampusTrust({token:'x',approved:true,expiresAt:'2020-01-01'}).status,TRUST_STATUS.EXPIRED))
test('rejects duplicate actions',()=>assert.equal(validateCampusTrust({token:'x',duplicate:true}).status,TRUST_STATUS.DUPLICATE))
test('accepts a valid credential',()=>assert.equal(validateCampusTrust({token:'x',approved:true}).status,TRUST_STATUS.VALID))
