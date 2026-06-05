import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { DOC_CATEGORY_LABELS, EMPLOYEE_DOCUMENTS, type DocumentCategory } from '@/lib/documents'

const CATEGORIES: (DocumentCategory | 'all')[] = ['all', 'tax', 'statements', 'guides', 'regulatory']

export function EmployeeDocumentsPage() {
  const [filter, setFilter] = useState<DocumentCategory | 'all'>('all')

  const docs = filter === 'all'
    ? EMPLOYEE_DOCUMENTS
    : EMPLOYEE_DOCUMENTS.filter((d) => d.category === filter)

  return (
    <div className="emp-page">
      <EmployeePageTitle
        title="Documents"
        subtitle="Tax certificates, statements, guides, and regulatory disclosures."
      />

      <div className="emp-chip-row emp-chip-row--wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`emp-chip${filter === cat ? ' emp-chip--active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat === 'all' ? 'All' : DOC_CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      <ul className="emp-doc-list">
        {docs.map((doc) => (
          <li key={doc.id}>
            <article className="emp-doc-card">
              <div className="emp-doc-icon" aria-hidden="true">📄</div>
              <div className="emp-doc-body">
                <strong>{doc.title}</strong>
                {doc.description && <p>{doc.description}</p>}
                <span className="emp-doc-meta">
                  {DOC_CATEGORY_LABELS[doc.category]} · {doc.date} · {doc.size}
                </span>
              </div>
              <button type="button" className="emp-doc-dl" aria-label={`Download ${doc.title}`}>
                ↓
              </button>
            </article>
          </li>
        ))}
      </ul>

      <p className="emp-disclaimer">
        Documents are illustrative. Production portal will sync with custodian and tax reporting systems.
      </p>

      <Link to="/employee/retirement" className="emp-link-block">
        View retirement plan & tax projection →
      </Link>
    </div>
  )
}
