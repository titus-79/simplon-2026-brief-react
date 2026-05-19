import './ColumnRigth.css'
import Image from "../../atome/Image/Image";
interface ColumnRigthProps {
    image1Class : string;
    image1Source : string;
    image2Class : string;
    image2Source : string;
}

export default function ColumnRigth(props: ColumnRigthProps) {
    return (
        <div className="column-right">
            <Image
                class= {props.image1Class}
                source={props.image1Source}
            />
            <Image 
                class= {props.image2Class}
                source={props.image2Source}
            />

        </div>
    )
}