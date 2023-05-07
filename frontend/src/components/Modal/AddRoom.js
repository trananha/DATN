import React, {memo} from "react";
import { Button, Form, Input, Modal, InputNumber, notification} from 'antd';
import { create_room } from "../../services/RoomService";
function AddRoom({isModalVisible, onClose, idBranch, type, room, getAllRooms}) {
    const onFinish = (values) => {
        const submitValues = {
            ...values,
            branch_id: idBranch
        }
        if (type==="add") {
            create_room(submitValues)
                .then(result => {
                    if (result.isSuccess) {
                        notification.success({message: "Thêm phòng chiếu thành công"})
                        onClose();
                        getAllRooms();
                    }
                })

        }
    }
    return (
        <Modal
            centered
            className="form"
            open={isModalVisible}
            onCancel={onClose}
            width={600}
            title={(type === "add")? "Thêm phòng chiếu": "Thông tin phòng chiếu"}
            footer={null}
        >
           <Form
                labelCol={{span: 6}}
                className="form-add-Room"
                onFinish={onFinish}
                initialValues={room}

           >
                <Form.Item
                    label="Tên phòng chiếu"
                    name="name"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên phòng chiếu!'
                        }
                    ]}
                >
                    <Input placeholder="Nhập tên phòng chiếu"/>
                </Form.Item>
                <Form.Item
                    label="Loại phòng chiếu"
                    name="type"
                >
                    <Input placeholder="Nhập loại phòng chiếu"/>
                </Form.Item>
                <Form.Item
                    label="Số hàng ghế"
                    name="num_row"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập số hàng ghế!'
                        }
                    ]}
                >
                    <InputNumber
                        addonAfter="hàng"
                        min={1}
                        max={100}
                    />
                </Form.Item>
                <Form.Item
                    label="Số ghế mỗi hàng"
                    name="num_column"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập số ghế mỗi hàng!'
                        }
                    ]}
                >
                    <InputNumber
                        addonAfter="cột"
                        min={1}
                        max={100}
                    />
                </Form.Item>
               
                <Form.Item
                    wrapperCol={{offset: 6}}
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        THÊM PHÒNG CHIẾU
                    </Button>
                    <Button
                        type="secondary"
                        onClick={onClose}
                        className="cancel-btn"
                        
                    >
                        HỦY
                    </Button>
                </Form.Item>

           </Form>
        </Modal>
    )
}

export default memo(AddRoom);