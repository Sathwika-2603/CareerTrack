function Layout() {
  return (
    <>
      <aside className="sidebar">
        <h2 className="logo">CareerTrack</h2>

        <nav>
          <a href="#" className="active">Dashboard</a>
          <a href="#applications">Applications</a>
          <a href="#add-application">Add Application</a>
        </nav>
      </aside>

      <header className="topbar">
        <h3>Job Application Manager</h3>
        <span>Welcome!</span>
      </header>
    </>
  )
}

export default Layout
