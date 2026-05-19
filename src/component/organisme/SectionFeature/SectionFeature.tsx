import Card from '../../molecule/Card/Card'
import './SectionFeature.css'
interface SectionFeatureProps {
    iClass1: string;
    iSource1: string;
    h3Content1: string;
    pContent1: string;
    iClass2: string;
    iSource2: string;
    h3Content2: string;
    pContent2: string;
    iClass3: string;
    iSource3: string;
    h3Content3: string;
    pContent3: string;
    iClass4: string;
    iSource4: string;
    h3Content4: string;
    pContent4: string;   
}

export default function SectionFeature(props: SectionFeatureProps) {
    return(
        <div className='section-feature'>
            <div className='card-row'>
                <Card
                    iClass={props.iClass1}
                    iSource={props.iSource1}
                    h3Content={props.h3Content1}
                    pContent={props.pContent1}
                />
                <Card
                    iClass={props.iClass2}
                    iSource={props.iSource2}
                    h3Content={props.h3Content2}
                    pContent={props.pContent2}
                />
            </div>
            <div className='card-row'>
                <Card
                    iClass={props.iClass3}
                    iSource={props.iSource3}
                    h3Content={props.h3Content3}
                    pContent={props.pContent3}
                />
                <Card
                    iClass={props.iClass4}
                    iSource={props.iSource4}
                    h3Content={props.h3Content4}
                    pContent={props.pContent4}
                />
            </div>

        </div>
    )
}