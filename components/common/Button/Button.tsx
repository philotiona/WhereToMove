import { type ReactNode } from "react";
interface PropTypes {
    type?: "submit" | "reset" | "button" | undefined,
    onClick?: () => void,
    text?: string,
    icon?: string,
    classname: string
}

export default function Button({type, text, onClick, icon, classname}: PropTypes): ReactNode {
    return(
        <button type={type} onClick={onClick} className={classname}>
            {icon}{text}
        </button>
    )
}