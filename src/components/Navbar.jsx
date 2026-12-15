function Navbar({ activeTab, setActiveTab, favoritesCount }) {

  return (
    <nav className="navbar">

      <div className="logo">
        <span>🎬</span> CineSearch
      </div>

      <div className="nav-links">

        <button
          className={activeTab === "home" ? "active" : ""}
          onClick={() => setActiveTab("home")}
        >
          Home
        </button>

        <button
          className={activeTab === "favorites" ? "active" : ""}
          onClick={() => setActiveTab("favorites")}
        >
          ♥ Favorites ({favoritesCount})
        </button>

      </div>

    </nav>
  );
}

export default Navbar;