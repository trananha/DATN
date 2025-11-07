import React, {memo} from "react";
import {Modal, Form, Input, DatePicker} from "antd";


function EditShowTime({isModalVisible, onClose, data}) {
    return(
        <Modal
            width={480}
            footer={null}
            title="Thông tin suất chiếu"
            centered
            className="form"
            onCancel={onClose}
            open={isModalVisible}
        >
            <Form
                labelCol={{span: 6}}
                className="form-add-Room"
                onFinish={onFinish}
                initialValues={date}
            >
                <Form.Item
                    label="Phim"
                    name="movie"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên phim'
                        }
                    ]}
                >
                    <Input/>
                </Form.Item>
                <Form.Item
                    label="Chi nhánh"
                    name="branch"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tê'
                        }
                    ]}
                >
                    <Input/>
                </Form.Item>
            </Form>
        </Modal>
    )
}
export default memo(EditShowTime)