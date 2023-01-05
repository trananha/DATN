import React, {memo, useState, useCallback} from "react";
import {Table, Button, Space, Input} from "antd";
import AddMovie from "../Modal/AddMovie";
import DeleteMovie from "../Modal/DeleteMovie";
const {Search} = Input


function ManageMovieComp () {

    const [addMovieVisible, setAddMovieVisible] = useState(false);
    const handleCloseAddMovie = useCallback(() => {
        setAddMovieVisible(false);
    }, [])

    const [deleteMovieVisible, setDeleteMovieVisible] = useState(false);
    const handleCloseDeleteMovie = useCallback(() => {
        setDeleteMovieVisible(false);
    }, [])


    const columns = [
        {
            title: 'Tên phim',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Ngày công chiếu',
            dataIndex: 'publish_date',
            key: 'publish_date',
        },
        {
            title: 'Tình trạng',
            dataIndex: 'status',
            key: 'status',
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: () => <Space size="middle">
                <span>Chỉnh sửa</span>
                <span onClick={() => setDeleteMovieVisible(true)}>Xoá</span>
                <span>Thống kê</span>
            </Space>
        }
    ]
    const fakeData = [
        {
            key: '1',
            name: 'Conan Movie 6',
            status: 'Đang công chiếu',
            publish_date: '22/10/2022',
        },
        {
            key: '2',
            name: 'Conan Movie 6',
            status: 'Đang công chiếu',
            publish_date: '22/10/2022',
        }
    ]
    return (
        <div className="main-content manage-movie manage">
            <div className="name-title">
                <span>QUẢN LÝ PHIM</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên phim..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                    />
                    <Button 
                        type="primary"
                        onClick={() => setAddMovieVisible(true)}
                    >Thêm phim
                    </Button>
                    <AddMovie
                        onClose={handleCloseAddMovie}
                        isModalVisible={addMovieVisible}
                    />
                    
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={fakeData}
            />
            <DeleteMovie
                onClose={handleCloseDeleteMovie}
                isModalVisible={deleteMovieVisible}
            />


        </div>
    )
}
export default memo(ManageMovieComp);
