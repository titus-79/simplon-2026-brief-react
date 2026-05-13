import Link from "../../atome/link/Link"
import './Navbar.css'

export default function Navbar() {
    return (
    <nav className="navbar">
        <Link name='Installer Signal' link='https://signal.org/fr/download/'></Link>
        <Link name='Aide' link='https://support.signal.org/hc/fr'></Link>
        <Link name='Blog' link='https://signal.org/blog/'></Link>
        <Link name='Développeurs' link='https://signal.org/docs/'></Link>
        <Link name='Carrières' link='https://signal.org/workworkwork/'></Link>
        <Link name='Faire un don' link='https://signal.org/fr/donate/'></Link>
    </nav>
    )

}