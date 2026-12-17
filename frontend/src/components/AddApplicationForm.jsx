
import { useState } from 'react'

function AddApplicationForm({ onAdd }) {
  const [company, setCompany] = useState('')
  const [jobRole, setJobRole] = useState('')
  const [appliedDate, setAppliedDate] = useState('')
  const [status, setStatus] = useState('Applied')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!company.trim() || !jobRole.trim() || !appliedDate) {
      alert('Please fill in all required fields.')
      return
    }

    const newApplication = {
      id: Date.now().toString(),
      company: company.trim(),
      jobRole: jobRole.trim(),
      appliedDate,
      status
    }

    onAdd(newApplication)

    setCompany('')
    setJobRole('')
    setAppliedDate('')
    setStatus('Applied')
  }

  return (
    <div id="add-application">
      <h2>Add New Application</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Job Role"
          value={jobRole}
          onChange={(e) => setJobRole(e.target.value)}
          required
        />

        <input
          type="date"
          value={appliedDate}
          onChange={(e) => setAppliedDate(e.target.value)}
          required
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button type="submit">Add Application</button>
      </form>
    </div>
  )
}

export default AddApplicationForm

