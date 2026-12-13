export class InMemoryRepository {
  constructor(seed=[]){this.records=new Map(seed.map(record=>[record.id,record]));this.audit=[]}
  async get(id){return this.records.get(id)}
  async put(record){this.records.set(record.id,record);return record}
  async update(id,changes){const current=await this.get(id);if(!current) return null;const next={...current,...changes,updatedAt:new Date().toISOString()};return this.put(next)}
  async recordAudit(entry){this.audit.push({...entry,timestamp:new Date().toISOString()});return this.audit.at(-1)}
  async hasAction(id,action){return this.audit.some(entry=>entry.recordId===id&&entry.actionTaken===action&&entry.status==='VALID')}
  async findBy(field,value){return [...this.records.values()].find(record=>record[field]===value)||null}
}
