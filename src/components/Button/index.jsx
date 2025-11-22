import propTypes from "prop-types";

import { Button } from "./styles";

function DefaulButton({ children, theme, ...props }) {
    return(

        <Button {...props} theme={theme}>{children}</Button>
    )

}

DefaulButton.propTypes = {
    children: propTypes.node.isRequired,
    theme: propTypes.string
}

export default DefaulButton