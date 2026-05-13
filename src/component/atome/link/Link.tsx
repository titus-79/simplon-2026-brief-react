import './Link.css'
interface LinkProps {
    name: string;
    link: string;
}

export default function Link(props: LinkProps) {
    return (
        <>
            <a className="link" href={props.link}> {props.name} </a>
        </>

    )

}