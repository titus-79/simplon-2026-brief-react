import Image from '../../atome/Image/Image'
import './Card.css'
interface CardProps {
    iClass: string;
    iSource: string;
    h3Content: string;
    pContent: string;
}

export default function Card(props: CardProps){
    return(
        <div className='card'>
            <Image
                class={props.iClass}
                source={props.iSource}
            />
            <h3>{props.h3Content}</h3>
            <p>{props.pContent}</p>
        </div>
    )
}