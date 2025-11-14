import { useState } from 'react'

function Drawer() {
    const [isOpened, setIsOpened] = useState(false);

    const toggleDrawer = () => () => {
        setState((prevState => !prevState));
    }
}