import Image from '../../atome/Image/Image';


interface SectionInfoReverse {
    iClass: string;
    iSource: string;
}

export default function SectionInfoReverse(props: SectionInfoReverse) {
    return (
        <div className='section-info-reverse'>

            <Image class={props.iClass} source={props.iSource} />
            
        </div>
    )
}