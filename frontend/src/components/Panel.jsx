export function Panel({title,children}){return <div className="panel"><h3>{title}</h3>{children}</div>}
export function Status({value}){return <span className="status">● {value}</span>}
export function Stat({icon:Icon,label,value}){return <div className="stat"><div><Icon size={18}/></div><small>{label}</small><strong>{value}</strong><span>Demo data · updated locally</span></div>}
export function Head({title,action,click}){return <div className="head"><h2>{title}</h2>{action&&<button className="primary" onClick={click}>{action}</button>}</div>}
export function Table({headers,rows}){return <div className="table"><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}>{j===row.length-1?<Status value={cell}/>:cell}</td>)}</tr>)}</tbody></table></div>}
