import './SectionHero.css'
import ColumnLeft from "../../molecule/ColumnLeft/ColumnLeft";
import ColumnRigth from "../../molecule/ColumnRigth/ColumnRigth";
interface SectionHeroProps {
    h1Name: string;
    pClass: string;
    pText : string;
    bClass: string;
    bName : string;
    bAction?: () => void;
    image1Class : string;
    image1Source : string;
    image2Class : string;
    image2Source : string;
}

export default function SectionHero(props: SectionHeroProps) {
    return (
        <section>
            <ColumnLeft 
                h1Name={props.h1Name}
                pClass={props.pClass}
                pText={props.pText}
                bClass={props.bClass}
                bName={props.bName}
                bAction={props.bAction}
            />
            <ColumnRigth
                image1Class={props.image1Class}
                image1Source={props.image1Source}
                image2Class={props.image2Class}
                image2Source={props.image2Source}
            />
        </section>
    )
}