import './index.css'

const TodoItem = props => {
  const {
    todoDetails,
    deleteTodo,
    editTodo,
    saveTodo,
    onChangeTask,

    onChecked,
  } = props
  const {title, id, edit, isCompleted, updatedText} = todoDetails
  const onSaveTodo = () => saveTodo(id)
  const onEditTodo = () => editTodo(id)
  const onDelete = () => deleteTodo(id)
  const onCheck = () => onChecked(id)
  const onUpdateText = event => onChangeTask(id, event.target.value)

  const completed = isCompleted ? 'strike text' : 'text'

  return (
    <li className='todo'>
      <input className='checkbox' onChange={onCheck} type='checkbox' />
      {edit ? (
        <p className={completed}>{title}</p>
      ) : (
        <input
          className='todo-change'
          type='text'
          value={updatedText}
          onChange={onUpdateText}
        />
      )}
      <div className='btn-container'>
        {edit ? (
          <button onClick={onEditTodo} className='edit-btn' type='button'>
            Edit
          </button>
        ) : (
          <button onClick={onSaveTodo} className='edit-btn' type='button'>
            Save
          </button>
        )}

        <button className='btn' type='button' onClick={onDelete}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
