import './Button.css'

interface buttonProps{
    class: string;
    name: string;
    action?: () => void;
}

export default function Button(props: buttonProps) {
    return (
        <>
        <button className={props.class} type="button" onClick={props.action}>{props.name}</button>
        </>
    )
}