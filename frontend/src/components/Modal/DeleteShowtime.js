import React, {memo} from "react";
import { Modal, notification } from 'antd';
import { deleteShowtime } from "../../services/ShowtimeService";
function DeleteShowtime({uid, onClose, isModalVisible, filter}) {
    const handleDelete = () => {
        deleteShowtime({
            uid
        })
            .then(result => {
                console.log(result)
                if (result.isSuccess) {
                    if (result.data === "Deleted successfully") {
                        notification.success({message: 'Xoá suất chiếu thành công'})
                        filter();
                        onClose();
                    } else {
                        notification.error({message: 'Không thể xoá suất chiếu do vé đã được bán ra'})
                    }
                } 
            })
    }
    return (
        <Modal
            centered
            className="form confirm-modal"
            open={isModalVisible}
            onCancel={onClose}
            width={480}
            okText="XOÁ SUẤT CHIẾU"
            cancelText="HỦY"
            onOk={handleDelete}
        >
            <span>Mã suất chiếu: {uid || ""}</span>
           <span className="warning">Bạn chắc chắn muốn xoá suất chiếu?</span>
           <span className="note">Khi xoá suất chiếu, mọi thông tin và suất vé sẽ bị gỡ khỏi hệ thống</span>
        </Modal>
    )
}

export default memo(DeleteShowtime);