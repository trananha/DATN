import React, {memo, useState, useCallback, useEffect, useContext} from "react";
import {Table, Button, Space, Input} from "antd";
import { getNews } from "../../services/NewsService";
import AddNews from "../Modal/AddNews";
import { UserContext } from "../UserProvider";
const {Search} = Input
function ManageNews () {
    const {user} = useContext(UserContext);
    const token = user.token;
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');

    const [news, setNews] = useState('');
    const [addNewsVisible, setAddNewsVisible] = useState(false);
    const handleCloseAddNews = useCallback(() => {
        setAddNewsVisible(false);
    }, [])

    const [editNewsVisible, setEditNewsVisible] = useState(false);
    const handleCloseEditNews = useCallback(() => {
        setEditNewsVisible(false);
    }, [])


    const setKey = text => {
        return text.id
    }

    const columns = [
        {
            title: 'Tiêu đề',
            dataIndex: 'title',
            key: 'title',
        },
        {
            title: 'Tác giả',
            dataIndex: 'author',
            key: 'author',
        },
        {
            title: 'Ngày đăng',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, news) => <Space size="middle">
                <span
                    onClick={() => {
                        setEditNewsVisible(true);
                        setNews(news);
                    }}
                >
                    Chỉnh sửa
                </span>
            </Space>
        }
    ]

    const getAllNews = useCallback(() => {
        getNews()
            .then(result => {
                console.log(result.data)
                if (result.isSuccess) setData(result.data)
            });
    }, [])

    useEffect(() => {
        getAllNews()
    }, [])

    console.log(data)

    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>Quản lý tin tức</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên tiêu đề..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                        onSearch={word => setKeyword(word)}
                        onPressEnter={e => setKeyword(e.target.value)}
                    />
                    <Button 
                        type="primary"
                        onClick={() => setAddNewsVisible(true)}
                        
                    >Thêm tin tức
                    </Button>
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={data.filter(item => item.title.includes(keyword))}
                clasName="table"
                rowKey={setKey}
            />
            {
                addNewsVisible && 
                <AddNews
                    onClose={handleCloseAddNews}
                    isModalVisible={addNewsVisible}
                    getNews={getAllNews}
                    type="add"
                />
            }
            {
                editNewsVisible && 
                <AddNews
                    onClose={handleCloseEditNews}
                    isModalVisible={editNewsVisible}
                    getNews={getAllNews}
                    type="edit"
                    news={news}
                />
            }
           
        </div>
    )
}
export default memo(ManageNews);
