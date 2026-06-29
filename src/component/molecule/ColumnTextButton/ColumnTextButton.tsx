import Button from '../../atome/Button/Button';
import './ColumnTextButton.css'
interface ColumnTextButtonProps{
    h1Name: string;
    pClass: string;
    pText : string;
    bClass: string;
    bName: string;
    bAction?: () => void;
}
export default function ColumnTextButton(props: ColumnTextButtonProps) {
    return (
        <div className='column-text'>
            <h1>{props.h1Name}</h1>
            <p className={props.pClass}>{props.pText}</p>
            <Button class={props.bClass} action={props.bAction} name={props.bName} />
        </div>
    )
}