import "./task.scss"
const Task = ({title, date, onDelete})=>{
    return(
        <li className="list-group-item d-flex justify-content-between align-items-center">
            <div>{title} 
        <span className="date">{date}</span>
        </div>
        <button 
        className="btn btn-danger"
        onClick={onDelete}
        >
            Šalinti
        </button>
        </li>
    )
}

export default Task