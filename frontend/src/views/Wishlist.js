import React, {memo} from "react";
import WishlistComp from "../components/WishlistComp";
import Layout from "./Layout";
function Wishlist() {
    return (
        <Layout
            active="0"
            content={<WishlistComp/>}
        />
    )
}

export default memo(Wishlist);