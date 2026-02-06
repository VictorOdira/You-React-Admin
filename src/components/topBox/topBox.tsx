import "./topBox.scss"
import { topDealsUsers } from "../../data" 

const TopBox = () => {
    return (
        <div className="topBox">
            <h1>Top Performers</h1>
            <div className="lists">
                {topDealsUsers.map(user => (
                    <div className="listItem" key={user.id}>
                        <div className="user">
                            <img src={user.img} alt="User Image" />
                            <div className="userTexts">
                                <span className="username">{user.username}</span>
                                <span className="email">{user.email}</span>
                            </div>
                        </div>
                        <span className="amount">${user.amount}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TopBox