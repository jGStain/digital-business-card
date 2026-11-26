import profileImage from './assets/Profile.jpg'

export default function Header() {
    return (
        <header>
            <img src={profileImage} className="profile-image" alt="Profile image of Jason Stainer" ></img>
        </header>
    )
}