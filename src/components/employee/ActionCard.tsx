import { Link } from 'react-router-dom'
import type { AppNotification } from '@/lib/notifications'

interface ActionCardProps {
  action: AppNotification
}

export function ActionCard({ action }: ActionCardProps) {
  return (
    <Link to={action.link} className="action-card">
      <span className="action-card-icon" aria-hidden="true">
        {action.priority === 'high' ? '!' : '→'}
      </span>
      <div className="action-card-body">
        <strong>{action.title}</strong>
        <span>{action.body}</span>
        {action.dueDate && <span className="action-card-due">Due {action.dueDate}</span>}
      </div>
    </Link>
  )
}
