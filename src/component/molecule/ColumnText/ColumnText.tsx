import './ColumnText.css'
interface ColumnTextProps{
    h1Name: string;
    pClass: string;
    pText : string;
}
export default function ColumnText(props: ColumnTextProps) {
    return (
        <div className='column-text'>
            <h1>{props.h1Name}</h1>
            <p className={props.pClass}>{props.pText}</p>
        </div>
    )
}