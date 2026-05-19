import Image from '../../atome/Image/Image';
import ColumnText from '../../molecule/ColumnText/ColumnText';
import './SectionInfo.css'
interface SectionInfoProps{
    h1Name: string;
    pClass: string;
    pText : string;
    iClass: string;
    iSource: string;
}

export default function SectionInfo(props: SectionInfoProps) {
    return (
        <div className='section-info'>
            <ColumnText h1Name={props.h1Name} pClass={props.pClass} pText={props.pText} />
            <Image class={props.iClass} source={props.iSource} />
        </div>
    )
}