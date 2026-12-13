import test from 'node:test'
import assert from 'node:assert/strict'
import { TRUST_STATUS, campusDistanceMeters, validateCampusTrust } from '../src/services/campusTrustEngine.js'

test('returns structured VALID result',()=>{const result=validateCampusTrust({token:'opaque',recordId:'pass-1',verificationType:'ACCESS'});assert.equal(result.status,TRUST_STATUS.VALID);assert.equal(result.recordId,'pass-1');assert.equal(result.actionTaken,'ALLOW');assert.ok(result.timestamp)})
test('rejects revoked credentials',()=>assert.equal(validateCampusTrust({token:'opaque',revoked:true}).status,TRUST_STATUS.REVOKED))
test('rejects closed sessions',()=>assert.equal(validateCampusTrust({token:'opaque',session:{required:true,open:false}}).status,TRUST_STATUS.SESSION_CLOSED))
test('rejects outside campus boundary',()=>assert.equal(validateCampusTrust({token:'opaque',location:{required:true,available:true,distanceMeters:100,radiusMeters:50}}).status,TRUST_STATUS.LOCATION_MISMATCH))
test('calculates a non-zero campus distance',()=>assert.ok(campusDistanceMeters({lat:12.9716,lon:77.5946},{lat:12.9726,lon:77.5946})>0))
