import logo from '../../../signal-assets-main/logo.png'
import Navbar from '../../molecule/navbar/Navbar'
import './Header.css'

export default function Header() {
    return (
        <header>
            <img src={logo} width="154" height="44" alt="Logo Signal"/>
            <Navbar/>
        </header>
    )
}