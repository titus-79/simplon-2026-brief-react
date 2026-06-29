import { useNavigate } from "react-router-dom";
import Header from "../organisme/header/Header";
import SectionHero from "../organisme/SectionHero/SectionHero";
import iphone from './../../assets/signal-iphone.png'
import pixel from './../../assets/signal-pixel.png'
import media from './../../assets/Media.png'
import call from './../../assets/Calls.png'
import stickers from './../../assets/Stickers.png'
import groups from './../../assets/Groups.png'
import SectionWhy from "../organisme/SectionWhy/SectionWhy";
import SectionInfo from "../organisme/SectionInfo/SectionInfo";
import animation from './../../assets/animation.png'
import NoAds from './../../assets/No-Ads.png'
import SectionFeature from "../organisme/SectionFeature/SectionFeature";


export default function Home() {
    // const navigate = useNavigate()
    // const handleClick = () => navigate('/telecharger')
    const handleClick = () => window.open('https://signal.org/fr/download/', '_blank')

    return (
        <>
        <Header/>

        <SectionHero
            h1Name='Exprimez-vous librement' 
            pClass='none' 
            pText='Ici commence une expérience de messagerie vraiment différente. Entrez dans un monde où la confidentialité et la protection de la vie privée sont de véritables priorités. Retrouvez toutes les fonctionnalités que vous attendez et découvrez celles dont vous ne pourrez plus vous passer.' 
            bClass='white-button' 
            bName='Installer Signal' 
            bAction={handleClick}
            image1Class='none'
            image1Source={iphone}
            image2Class='none'
            image2Source={pixel}
        />

        <SectionWhy
            h2name="Pourquoi choisir Signal ?"
            pContent="Simplicité. Puissance. Sécurité. Découvrez ce qui fait de Signal une messagerie vraiment à part."
        />

        <SectionInfo
            h1Name='Zéro compromis sur la sécurité'
            pClass="none"
            pText="Nous avons développé une méthode de chiffrement de bout en bout ultramoderne, qui s’appuie sur notre protocole open source pour assurer la sécurité de vos conversations. Nous ne pouvons ni lire vos messages, ni écouter vos appels. En clair : vous seul y avez accès. Et personne d’autre. La confidentialité n’est pas une option facultative : elle fait partie de notre ADN. Intégrée au cœur de Signal dès sa conception, elle s’applique à tous les messages, à tous les appels, tout le temps."
            iClass="none"
            iSource={animation}
        />

        <SectionFeature
            iClass1='none'
            iSource1={media}
            h3Content1='Des échanges illimités'
            pContent1='Partagez gratuitement des messages texte, des messages vocaux, des photos, des vidéos et des GIF. Signal utilise la connexion de données de votre téléphone, ce qui vous épargne les coûts liés à l’envoi de SMS et de MMS.'
            iClass2='none'
            iSource2={call}
            h3Content2='Exprimez-vous librement'
            pContent2='Passez des appels vocaux et vidéo de très grande qualité, que vos interlocuteurs se trouvent à l’autre bout de la ville ou à l’autre bout du monde. Le tout, gratuitement.'
            iClass3='none'
            iSource3={stickers}
            h3Content3='Une confidentialité à 360° – même pour les stickers'
            pContent3='Avec nos stickers chiffrés, exprimez-vous encore plus librement. Vous êtes même libre de créer et de partager vos propres packs de stickers.'
            iClass4='none'
            iSource4={groups}
            h3Content4='Des groupes pour se retrouver'
            pContent4='Avec les conversations de groupe, garder le contact avec votre famille, vos amis et vos collègues n’a jamais été aussi simple.'
        />

                <SectionInfo
            h1Name='Zéro publicité. Zéro cookie de suivi. Vraiment.'
            pClass="none"
            pText="Ici, aucune publicité, aucune affiliation marketing, zéro cookie de suivi dystopique. Respirez... Et ne pensez qu’à l’essentiel : partager de précieux moments avec ceux et celles qui comptent pour vous."
            iClass="none"
            iSource={NoAds}
        />


        </>
    )
}