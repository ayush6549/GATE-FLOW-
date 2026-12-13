export function attendanceRate(records){return records.length?Math.round(records.filter(r=>r.status==='Present').length/records.length*1000)/10:0}
