import './Image.css'
interface ImageProps {
    class: string;
    source: string;
}

export default function Image(props: ImageProps) {
    return (
        <>
            <img 
                className={props.class}
                src={props.source}
            />
        </>
    )
}