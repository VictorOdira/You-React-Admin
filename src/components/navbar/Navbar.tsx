import "./navbar.scss"

const Navbar = () => {
    return(
        <div className="navbar">Navbar
            <div className="logo">
                <img src="logo.svg" alt="" />
                <span>OdingoAnalytics</span>
            </div>
            <div className="icons">
                <img src="/search.svg" alt="" className="icon" />
                <img src="/app.svg" alt="" className="icon" />
                <img src="expand.svg" alt="" className="icon" />
                <div className="notification">
                    <img src="/notification.svg" alt="" />
                    <span>1</span>
                </div>
                <div className="user">
                    <img src="https://media.licdn.com/dms/image/v2/D4D03AQH4jVSSTFjbgw/profile-displayphoto-scale_400_400/B4DZtmZLBDK0Ag-/0/1766949434189?e=1772064000&v=beta&t=qt2Y0QePJUsJVPADwGCYEODV3oaBi4bTUwegpKbe56M" alt="" />
                    <span>Victor</span>
                </div>
                <img src="/settings.svg" alt="" className="icon" />
            </div>
        </div>
    )
}

export default Navbar
