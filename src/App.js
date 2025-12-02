import {Component} from 'react'
import './App.css'

class App extends Component {
  state = {inputText: '', isSaved: false}

  onChangeInput = event => {
    this.setState({inputText: event.target.value})
  }

  onClickSave = () => {
    this.setState({isSaved: true})
  }

  onClickEdit = () => {
    this.setState({isSaved: false})
  }

  render() {
    const {inputText, isSaved} = this.state
    console.log(inputText)
    return (
      <div className="container">
        <div className="sub-container">
          <h1 className="heading">Editable Text Input</h1>
          {!isSaved && (
            <div>
              <input
                type="text"
                className="input"
                onChange={this.onChangeInput}
                value={inputText}
              />
              <button
                className="button"
                type="button"
                onClick={this.onClickSave}
              >
                Save
              </button>
            </div>
          )}

          {isSaved && (
            <div className="edit-container">
              <p className="para">{inputText}</p>
              <button
                className="button"
                type="button"
                onClick={this.onClickEdit}
              >
                Edit
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }
}

export default App
