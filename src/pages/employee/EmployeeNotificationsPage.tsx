import { Link } from 'react-router-dom'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { EMPLOYEE_NOTIFICATIONS } from '@/lib/notifications'

export function EmployeeNotificationsPage() {
  const actions = EMPLOYEE_NOTIFICATIONS.filter((n) => n.type === 'action')
  const info = EMPLOYEE_NOTIFICATIONS.filter((n) => n.type === 'info')

  return (
    <div className="emp-page">
      <EmployeePageTitle
        title="Notifications"
        subtitle="Actions to do and account updates."
      />

      {actions.length > 0 && (
        <section className="emp-card">
          <h2 className="emp-card-title">Actions to do</h2>
          <ul className="notif-list">
            {actions.map((n) => (
              <li key={n.id}>
                <Link to={n.link} className={`notif-item${!n.read ? ' notif-item--unread' : ''}`}>
                  <span className={`notif-priority notif-priority--${n.priority}`} aria-hidden="true" />
                  <div>
                    <strong>{n.title}</strong>
                    <p>{n.body}</p>
                    {n.dueDate && <span className="notif-due">Due {n.dueDate}</span>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="emp-card">
        <h2 className="emp-card-title">Updates</h2>
        <ul className="notif-list">
          {info.map((n) => (
            <li key={n.id}>
              <Link to={n.link} className={`notif-item${!n.read ? ' notif-item--unread' : ''}`}>
                <span className="notif-priority notif-priority--normal" aria-hidden="true" />
                <div>
                  <strong>{n.title}</strong>
                  <p>{n.body}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
