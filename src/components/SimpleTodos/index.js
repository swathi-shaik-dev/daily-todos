import {v4 as uuidv4} from 'uuid'
import {Component} from 'react'
import TodoItem from '../TodoItem'

import './index.css'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
    edit: true,
    isCompleted: false,
    updatedText: '',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
    edit: true,
    isCompleted: false,
    updatedText: '',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
    edit: true,
    isCompleted: false,
    updatedText: '',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
    edit: true,
    isCompleted: false,
    updatedText: '',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
    edit: true,
    isCompleted: false,
    updatedText: '',
  },
  {
    id: 6,
    title: 'Fix the production issue',
    edit: true,
    isCompleted: false,
    updatedText: '',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
    edit: true,
    isCompleted: false,
    updatedText: '',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
    edit: true,
    isCompleted: false,
    updatedText: '',
  },
]

class SimpleTodos extends Component {
  state = {todoDetails: initialTodosList, givenTodo: ''}

  onEnterTodo = event => {
    this.setState({givenTodo: event.target.value})
  }

  onChangeTask = (id, value) => {
    this.setState(prevState => ({
      todoDetails: prevState.todoDetails.map(each =>
        each.id === id ? {...each, updatedText: value} : each,
      ),
    }))
  }

  onChecked = id => {
    this.setState(prevState => ({
      todoDetails: prevState.todoDetails.map(each =>
        each.id === id ? {...each, isCompleted: !each.isCompleted} : each,
      ),
    }))
  }

  onAddTodo = () => {
    const {givenTodo} = this.state
    const todoArr = givenTodo.split(' ')
    if (!Number(todoArr.at(-1))) {
      const todoItem = {
        id: uuidv4(),
        title: givenTodo,
        edit: true,
        isCompleted: false,
        updatedText: '',
      }
      this.setState(prevState => ({
        todoDetails: [...prevState.todoDetails, todoItem],
        givenTodo: '',
      }))
    } else {
      const num = Number(todoArr.at(-1))
      const text = todoArr.slice(0, -1).join(' ')
      for (let i = 0; i < num; i += 1) {
        const todoItem = {
          id: uuidv4(),
          title: text,
          edit: true,
          isCompleted: false,
          updatedText: '',
        }
        this.setState(prevState => ({
          todoDetails: [...prevState.todoDetails, todoItem],
          givenTodo: '',
        }))
      }
    }
  }

  editTodo = id => {
    this.setState(prevState => ({
      todoDetails: prevState.todoDetails.map(each =>
        each.id === id ? {...each, edit: false, updatedText: each.title} : each,
      ),
    }))
  }

  saveTodo = id => {
    this.setState(prevState => ({
      todoDetails: prevState.todoDetails.map(each =>
        each.id === id ? {...each, title: each.updatedText, edit: true} : each,
      ),
    }))
  }

  deleteTodo = id => {
    const {todoDetails} = this.state
    const filteredTodo = todoDetails.filter(eachTodo => eachTodo.id !== id)
    this.setState({todoDetails: filteredTodo})
  }

  render() {
    const {todoDetails, givenTodo} = this.state

    return (
      <div className="container">
        <div className="card">
          <h1 className="heading">Simple Todos</h1>
          <div className="add-container">
            <input
              onChange={this.onEnterTodo}
              className="task"
              type="text"
              value={givenTodo}
              placeholder="Enter todos"
            />
            <button onClick={this.onAddTodo} className="add-btn" type="button">
              Add
            </button>
          </div>
          <ul className="list-container">
            {todoDetails.map(eachTodo => (
              <TodoItem
                key={eachTodo.id}
                todoDetails={eachTodo}
                deleteTodo={this.deleteTodo}
                editTodo={this.editTodo}
                saveTodo={this.saveTodo}
                onChangeTask={this.onChangeTask}
                onChecked={this.onChecked}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
