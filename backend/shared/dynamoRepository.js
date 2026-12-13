import {DynamoDBClient} from '@aws-sdk/client-dynamodb'
import {DynamoDBDocumentClient,GetCommand,PutCommand,UpdateCommand,QueryCommand} from '@aws-sdk/lib-dynamodb'

const client=DynamoDBDocumentClient.from(new DynamoDBClient({}))
export class DynamoRepository{
  constructor(tableName,{partitionKey='id',sortKey}={}){if(!tableName)throw new Error('DynamoDB table name is required');this.tableName=tableName;this.partitionKey=partitionKey;this.sortKey=sortKey}
  async get(key){const result=await client.send(new GetCommand({TableName:this.tableName,Key:key}));return result.Item||null}
  async put(record,conditionExpression){await client.send(new PutCommand({TableName:this.tableName,Item:record,...(conditionExpression?{ConditionExpression:conditionExpression}: {})}));return record}
  async update(key,changes){const entries=Object.entries(changes);const names=Object.fromEntries(entries.map(([field],i)=>[`#f${i}`,field]));const values=Object.fromEntries(entries.map(([field,value],i)=>[`:v${i}`,value]));const expression=entries.map(([,],i)=>`#f${i} = :v${i}`).join(', ');const result=await client.send(new UpdateCommand({TableName:this.tableName,Key:key,UpdateExpression:`SET ${expression}`,ExpressionAttributeNames:names,ExpressionAttributeValues:values,ReturnValues:'ALL_NEW'}));return result.Attributes}
  async findBy(field,value){const items=await this.query(`${field}Index`,field,value);return items[0]||null}
  async query(indexName,keyName,keyValue){const result=await client.send(new QueryCommand({TableName:this.tableName,IndexName:indexName,KeyConditionExpression:'#key = :value',ExpressionAttributeNames:{'#key':keyName},ExpressionAttributeValues:{':value':keyValue}}));return result.Items||[]}
}
