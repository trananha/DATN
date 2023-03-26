import { notification } from "antd";
import React, { memo, useEffect, useState } from "react";
import { addPicture } from "../../services/MoviesService";

function AddImage({image, setAttachment}) {
    const [picture, setPicture] = useState();

    useEffect(() => {
        return () => {
            picture && URL.revokeObjectURL(picture.preview)
        }
    })

    const handlePreviewPicture = e => {
        const file = e.target.files[0];
        file.preview = URL.createObjectURL(file);
        setAttachment(file);
        setPicture(file)
        let submitData = {
            file: file,
            type: 'MOVIE_POSTER'
        };
        // console.log(submitData)
        // addPicture(submitData)
        //     .then(result => {
        //         console.log(result)
        //         if (result.isSuccess) {
        //             let res = [result.data.file_path];
        //         } else {
        //             notification.error({message: 'Failed'})
        //         }
        //     })
    }
    return (
        <div className="add-image">
            <input
                id="selectImg"
                type="file"
                onChange={handlePreviewPicture}
                
            />
        </div>
    )
}
export default memo(AddImage)