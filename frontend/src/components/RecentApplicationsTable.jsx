
import { useState } from 'react'

function RecentApplicationsTable({ applications, onEdit, onDelete }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.jobRole.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || app.status === filter

    return matchesSearch && matchesFilter
  })

  const handleEdit = (app) => {
    const company = window.prompt('Enter company name:', app.company)
    if (company === null || !company.trim()) return

    const jobRole = window.prompt('Enter job role:', app.jobRole)
    if (jobRole === null || !jobRole.trim()) return

    const status = window.prompt(
      'Enter status: Applied, Interview, Selected or Rejected',
      app.status
    )

    if (status === null) return

    const validStatuses = ['Applied', 'Interview', 'Selected', 'Rejected']

    if (!validStatuses.includes(status)) {
      alert('Please enter a valid status.')
      return
    }

    onEdit(app._id, {
      company: company.trim(),
      jobRole: jobRole.trim(),
      status
    })
  }

  return (
    <div id="applications">
      <h2>Recent Applications</h2>

      <input
        type="text"
        placeholder="Search company or job role..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All Statuses</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Selected">Selected</option>
        <option value="Rejected">Rejected</option>
      </select>

      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Job Role</th>
            <th>Applied Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredApplications.map((app) => (
            <tr key={app._id}>
              <td>{app.company}</td>
              <td>{app.jobRole}</td>
              <td>{app.appliedDate?.slice(0, 10)}</td>
              <td>{app.status}</td>
              <td>
                <div className="action-buttons">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(app)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(app._id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredApplications.length === 0 && (
        <p>No applications found.</p>
      )}
    </div>
  )
}

export default RecentApplicationsTable
