import React, {memo} from "react";
import { Button, Form, Input, Modal, InputNumber, Switch } from 'antd';
function AddRoom(props) {
    const onFinish = (values) => {
        const submitValues = {
            ...values,

        }
        console.log(submitValues);
    }
    return (
        <Modal
            centered
            className="form"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={600}
            title="Thêm phòng chiếu"
            footer={null}
        >
           <Form
                labelCol={{span: 6}}
                className="form-add-Room"
                onFinish={onFinish}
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
                    name="row"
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
                    />
                </Form.Item>
                <Form.Item
                    label="Số ghế mỗi hàng"
                    name="col"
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
                    />
                </Form.Item>
                <Form.Item
                    label="Hoạt động"
                    name="status"
                >
                    <Switch
                        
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
                        onClick={props.onClose}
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