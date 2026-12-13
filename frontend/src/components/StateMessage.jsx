export function LoadingState({label='Loading'}){return <div role="status" className="panel">{label}…</div>}
export function EmptyState({title='Nothing here yet',description='New activity will appear here.'}){return <div className="panel"><h3>{title}</h3><p>{description}</p></div>}
export function ErrorState({message='Something went wrong. Please try again.'}){return <div role="alert" className="panel">{message}</div>}
