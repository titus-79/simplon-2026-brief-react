import './SectionWhy.css'
interface SectionWhyProps {
    h2name: string;
    pContent: string;
}

export default function SectionWhy(props: SectionWhyProps) {
    return (
        <div className="sectionWhy">
            <h2>{props.h2name}</h2>
            <p>{props.pContent}</p>
        </div>
    )
}