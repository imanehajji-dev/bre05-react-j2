const User = (props) => {
  return (
    <article className="heading" >
        <h2>User {props.username}</h2>
        <a href="">{props.email}</a>
    </article>
  )
}

export default User;
