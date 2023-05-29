import React, {memo, useState, useCallback, useEffect, useContext} from "react";
import {Table, Button, Space, Input} from "antd";
import ReplyContact from "../Modal/ReplyContact";
import { getContacts } from "../../services/ContactService";
import { UserContext } from "../UserProvider";
const {Search} = Input


function ManageContact () {
    const {user} = useContext(UserContext);
    const token = user.token;
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');
    const [contact, setContact] = useState({});

    const [replyModalVisible, setReplyModalVisible] = useState(false);
    const handleCloseReplyModal = useCallback(() => {
        setReplyModalVisible(false);
    }, [])

    const setKey = text => {
        return text.id
    }

    const columns = [
        {
            title: 'Tên người gửi',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Chủ đề liên hệ',
            dataIndex: 'topic',
            key: 'topic',
        },
        {
            title: 'Tình trạng',
            dataIndex: 'status',
            
            key: 'status',
            render: (_, text) => <Space size="middle">
                {
                    text.is_replied? <span>Đã phản hồi</span>
                    : <span> Chưa phản hồi</span>
                }
                {text.status}
            </Space>
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, contact) => <Space size="middle">
                {
                    contact.is_replied? <></>
                    : <span
                    onClick={() => {
                        setContact(contact);
                        setReplyModalVisible(true);
                    }}
                >Trả lời</span>
                }
                
                <span>Xoá</span>
            </Space>
        }
    ]

    const getAllContacts = useCallback(() => {
        getContacts(token)
            .then(result => {
                if (result.isSuccess) setData(result.data)
            });
    }, [token])

    useEffect(() => {
        getAllContacts()
    }, [getAllContacts])

    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>Quản lý liên hệ</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên chủ đề..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                        onSearch={word => setKeyword(word)}
                        onPressEnter={e => setKeyword(e.target.value)}
                    />
                    <Button 
                        type="primary"
                        
                    >Xoá tất cả
                    </Button>
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={data.filter(item => item.topic.includes(keyword))}
                clasName="table"
                rowKey={setKey}
            />
            <ReplyContact
                isModalVisible={replyModalVisible}
                onClose={handleCloseReplyModal}
                data={contact}
                getContacts={getAllContacts}
            />
        </div>
    )
}
export default memo(ManageContact);
