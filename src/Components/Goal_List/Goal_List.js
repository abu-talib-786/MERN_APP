import './Goal_List.css'

const Goal_List = props => {
    // console.log(props.goals)
    return (
        <ul className='goal-list'>
            {props.goals.map( (goal) => {
                return <li key={goal.id}>{goal.text}</li>;
            })}
      </ul>
    )
};

export default Goal_List;