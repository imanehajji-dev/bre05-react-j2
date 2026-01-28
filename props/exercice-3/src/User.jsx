const User = (props) => {
  return (
    <article className="heading" >
        <h2>User {props.identity.firstName} {props.identity.lastName}</h2>
        <a href="">{props.identity.email}</a>
    </article>
  )
}

export default User;
