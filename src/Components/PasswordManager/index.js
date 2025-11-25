import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItems from '../PasswordItems'
import './index.css'

const initialPasswordList = []

class PasswordManager extends Component {
  state = {
    passwordList: initialPasswordList,
    websiteInput: '',
    usernameInput: '',
    passwordInput: '',
    searchInput: '',
    showPasswords: false,
  }

  handleWebsiteChange = event => {
    this.setState({websiteInput: event.target.value})
  }

  handleUsernameChange = event => {
    this.setState({usernameInput: event.target.value})
  }

  handlePasswordChange = event => {
    this.setState({passwordInput: event.target.value})
  }

  handleDeletePassword = id => {
    this.setState(prevState => ({
      passwordList: prevState.passwordList.filter(
        passwordItem => passwordItem.id !== id,
      ),
    }))
  }

  handleSearchChange = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  handleShowPasswordsChange = event => {
    this.setState({showPasswords: event.target.checked})
  }

  handleSubmit = event => {
    event.preventDefault()
    const {websiteInput, usernameInput, passwordInput} = this.state
    if (websiteInput !== '' && usernameInput !== '' && passwordInput !== '') {
      this.setState(prevState => ({
        passwordList: [
          ...prevState.passwordList,
          {
            id: uuidv4(),
            websiteInitial: prevState.websiteInput[0].toUpperCase(),
            website: prevState.websiteInput,
            username: prevState.usernameInput,
            password: prevState.passwordInput,
          },
        ],
        websiteInput: '',
        usernameInput: '',
        passwordInput: '',
      }))
    }
  }

  render() {
    const {
      passwordList,
      websiteInput,
      usernameInput,
      passwordInput,
      searchInput,
      showPasswords,
    } = this.state

    const filteredPasswordList = passwordList.filter(passwordItem =>
      passwordItem.website.toLowerCase().includes(searchInput.toLowerCase()),
    )

    const passwordsCount = filteredPasswordList.length

    return (
      <div className="password-manager-bg">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />
        <div className="password-manager-container">
          <div className="input-section">
            <form className="input-form" onSubmit={this.handleSubmit}>
              <h1 className="form-title">Add New Password</h1>
              <div className="input-container">
                <div className="input-icon-container">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                    alt="website"
                    className="input-icon"
                  />
                </div>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter Website"
                  onChange={this.handleWebsiteChange}
                  value={websiteInput}
                />
              </div>
              <div className="input-container">
                <div className="input-icon-container">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                    alt="username"
                    className="input-icon"
                  />
                </div>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter Username"
                  onChange={this.handleUsernameChange}
                  value={usernameInput}
                />
              </div>
              <div className="input-container">
                <div className="input-icon-container">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                    alt="password"
                    className="input-icon"
                  />
                </div>
                <input
                  type="password"
                  className="input-field"
                  placeholder="Enter Password"
                  onChange={this.handlePasswordChange}
                  value={passwordInput}
                />
              </div>
              <button type="submit" className="add-button">
                Add
              </button>
            </form>
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
              alt="password manager"
              className="password-manager-image"
            />
          </div>
          <div className="passwords-display-section">
            <div className="passwords-header">
              <div className="passwords-title-container">
                <h1 className="passwords-title">Your Passwords</h1>
                <p className="passwords-count">{passwordsCount}</p>
              </div>
              <div className="search-input-container">
                <div className="input-icon-container" style={{height: '30px'}}>
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                    alt="search"
                    className="input-icon"
                  />
                </div>
                <input
                  type="search"
                  className="input-field search-field"
                  placeholder="Search"
                  onChange={this.handleSearchChange}
                  value={searchInput}
                />
              </div>
            </div>
            <div className="show-passwords-toggle">
              <input
                type="checkbox"
                id="show-passwords-checkbox"
                className="toggle-checkbox"
                checked={showPasswords}
                onChange={this.handleShowPasswordsChange}
              />
              <label htmlFor="show-passwords-checkbox" className="toggle-label">
                Show Passwords
              </label>
            </div>
            {passwordsCount > 0 ? (
              <ul className="passwords-list">
                {filteredPasswordList.map(passwordItem => (
                  <PasswordItems
                    key={passwordItem.id}
                    passwordDetails={passwordItem}
                    onDeletePassword={this.handleDeletePassword}
                    showPasswords={showPasswords}
                  />
                ))}
              </ul>
            ) : (
              <div className="no-passwords-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                  alt="no passwords"
                  className="no-passwords-image"
                />
                <p className="no-passwords-text">No Passwords</p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default PasswordManager
