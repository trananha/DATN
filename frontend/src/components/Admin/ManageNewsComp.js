import React, {memo, useState, useCallback, useEffect, useContext} from "react";
import {Table, Button, Space, Input} from "antd";
import { getNews } from "../../services/NewsService";
import AddNews from "../Modal/AddNews";
import { UserContext } from "../UserProvider";
const {Search} = Input
function ManageNewsComp () {
    const {user} = useContext(UserContext);
    const token = user.token;
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');

    const [addNewsVisible, setAddNewsVisible] = useState(false);
    const [nameNews, setNameNews] = useState('');
    const handleCloseAddNews = useCallback(() => {
        setAddNewsVisible(false);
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
            <AddNews
                onClose={handleCloseAddNews}
                isModalVisible={addNewsVisible}
                getNews={getAllNews}
            />
           
        </div>
    )
}
export default memo(ManageNewsComp);
