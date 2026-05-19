import Button from '../../atome/Button/Button';
import './ColumnLeft.css'
interface ColumnLeftProps{
    h1Name: string;
    pClass: string;
    pText : string;
    bClass: string;
    bName : string;
    bAction?: () => void;
}

export default function ColumnLeft(props: ColumnLeftProps) {
    return (
        <div className='column-left'>
            <h1>{props.h1Name}</h1>
            <p className={props.pClass}>{props.pText}</p>
            <Button class={props.bClass} action={props.bAction} name={props.bName} />
        </div>
    )
}