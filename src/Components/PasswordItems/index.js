const PasswordItems = props => {
  const {passwordDetails, onDeletePassword, showPasswords} = props
  const {id, websiteInitial, website, username, password} = passwordDetails

  const handleDelete = () => {
    onDeletePassword(id)
  }

  return (
    <li className="password-item-card">
      <div className="password-info">
        <div className="website-initial">{websiteInitial}</div>
        <div>
          <p className="password-text">{website}</p>
          <p className="password-text">{username}</p>
          {!showPasswords ? (
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
              alt="stars"
              className="stars-image"
            />
          ) : (
            <p className="password-text">{password}</p>
          )}
        </div>
      </div>
      <button
        type="button"
        className="delete-button"
        onClick={handleDelete}
        data-testid="delete"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          className="delete-icon"
          alt="delete"
        />
      </button>
    </li>
  )
}

export default PasswordItems
