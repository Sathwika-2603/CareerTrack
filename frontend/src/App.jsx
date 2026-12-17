
import { useState, useEffect } from 'react'
import axios from 'axios'
import Layout from './components/Layout'
import SummaryCards from './components/SummaryCards'
import RecentApplicationsTable from './components/RecentApplicationsTable'
import AddApplicationForm from './components/AddApplicationForm'
import './App.css'

const API_URL = 'http://localhost:5000/api/applications'

function App() {
  const [applications, setApplications] = useState([])
  const [error, setError] = useState('')

  // Load applications from MongoDB
  useEffect(() => {
    fetchApplications()
  }, [])

  const fetchApplications = async () => {
  try {
    const response = await axios.get(API_URL)
    setApplications(response.data)
    setError('')
  } catch (error) {
    console.error('Error fetching applications:', error)
    setError('Unable to load applications. Please check your server connection.')
  }
}

  // Add application to MongoDB
  const addApplication = async (newApplication) => {
    try {
      const response = await axios.post(API_URL, newApplication)
      setApplications((previous) => [...previous, response.data])
    } catch (error) {
      console.error('Error adding application:', error)
      alert('Could not save application. Please try again.')
    }
       
  }
    // Update application in MongoDB
  const editApplication = async (id, updatedData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, updatedData)

      setApplications((previous) =>
        previous.map((app) =>
          app._id === id ? response.data : app
        )
      )
    } catch (error) {
      console.error('Error updating application:', error)
      alert('Could not update application.')
    }
  }

  // Delete application from MongoDB
  const deleteApplication = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmDelete) return

    try {
      await axios.delete(`${API_URL}/${id}`)

      setApplications((previous) =>
        previous.filter((app) => app._id !== id)
      )
    } catch (error) {
      console.error('Error deleting application:', error)
      alert('Could not delete application.')
    }
  }
  const totalCount = applications.length

  const appliedCount = applications.filter(
    (app) => app.status === 'Applied'
  ).length

  const interviewsCount = applications.filter(
    (app) => app.status === 'Interview'
  ).length

  const selectedCount = applications.filter(
    (app) => app.status === 'Selected'
  ).length

  return (
    <div className="dashboard">
      <Layout />

      <main className="dashboard-content">
        <h1 className="page-title">CareerTrack Dashboard</h1>
        {error && (
          <p className="error-message">{error}</p>
        )}

        <SummaryCards
          totalCount={totalCount}
          appliedCount={appliedCount}
          interviewsCount={interviewsCount}
          selectedCount={selectedCount}
        />

        <div className="two-column-layout">
          <section className="recent-apps-card">
           <RecentApplicationsTable
            applications={applications}
            onEdit={editApplication}
            onDelete={deleteApplication}
           />
         </section>
        

          <section className="add-app-card">
            <AddApplicationForm onAdd={addApplication} />
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
