import React, {memo} from "react";
import tags from "../../utils/tags";
import { Button, Form, Input, Modal, InputNumber, Select, notification } from 'antd';
import { addMovie } from "../../services/MoviesService";
function AddMovie({onClose, isModalVisible, type, movie}) {
    console.log(movie)
    const onFinish = (data) => {
        console.log(data)
        addMovie(data)
            .then(result => console.log(result))
    }
    return (
        <Modal
            centered
            className="form"
            open={isModalVisible}
            onCancel={onClose}
            width={600}
            title= {type === "add"? "Thêm phim": "Thông tin phim"}
            footer={null}
        >
           <Form
                labelCol={{span: 6}}
                className="form-add-movie"
                onFinish={onFinish}
                initialValues={movie}
           >
                <Form.Item
                    label="Tên phim"
                    name="name"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên phim!'
                        }
                    ]}
                >
                    <Input placeholder="Nhập tên phim"/>
                </Form.Item>
                <Form.Item
                    label="Quốc gia"
                    name="country"
                >
                    <Input placeholder="Nhập quốc gia"/>
                </Form.Item>
                {/* <Form.Item
                    label="Hình thức"
                    name="form"
                >
                    <Checkbox.Group>

                        <Checkbox value="phude">Phụ đề</Checkbox>
                        <Checkbox value="thuyetminh">Thuyết minh</Checkbox>
                        <Checkbox value="longtieng">Lồng tiếng</Checkbox>
                    </Checkbox.Group>
                </Form.Item> */}

                <Form.Item
                    label="Hãng sản xuất"
                    name="studio"
                >
                    <Input placeholder="Nhập tên hãng sản xuất"/>
                </Form.Item>

                <Form.Item
                    label="Diễn viên"
                    name="actors"
                >
                    <Input placeholder="Nhập tên diễn viên"/>
                </Form.Item>

                <Form.Item
                    label="Đạo diễn"
                    name="director"
                >
                    <Input placeholder="Nhập tên đạo diễn"/>
                </Form.Item>

                <Form.Item
                    label="Thời lượng"
                    name="duration"
                >
                    <InputNumber 
                        placeholder="Nhập thời lượng" 
                        min={0}
                        addonAfter="phút"
                    />
                </Form.Item>
                <Form.Item
                    label="Nội dung"
                    name="description"
                >
                    <Input.TextArea rows={3} placeholder="Nhập nội dung"/>
                </Form.Item>
                <Form.Item
                    label="Tags"
                    name="tags"
                >
                    <Select
                        mode="multiple"
                        allowClear
                        placeholder="Chọn một hoặc nhiều tags"
                        options={tags.map((item) => ({
                            label: item,
                            value: item,
                        }))}
                    />
                </Form.Item>
                <Form.Item
                    wrapperCol={{offset: 6}}
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        {type === "add"? "THÊM PHIM" : "CẬP NHẬT"}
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

export default memo(AddMovie);