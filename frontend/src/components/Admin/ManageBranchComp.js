import React, {memo, useState, useCallback} from "react";
import {Table, Button, Space, Input} from "antd";
import DeleteBranch from "../Modal/DeleteBranch";
import AddBranch from "../Modal/AddBranch";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";
const {Search} = Input


function ManageBranchComp () {
    const navigate = useNavigate()

    const [addBranchVisible, setAddBranchVisible] = useState(false);
    const [nameBranch, setNameBranch] = useState('');
    const handleCloseAddBranch = useCallback(() => {
        setAddBranchVisible(false);
    }, [])

    const [deleteBranchVisible, setDeleteBranchVisible] = useState(false);
    const handleCloseDeleteBranch = useCallback(() => {
        setDeleteBranchVisible(false);
    }, [])


    const columns = [
        {
            title: 'Tên chi nhánh',
            dataIndex: 'name',
            key: 'name',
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
            render: (_, Branch) => <Space size="middle">
                <span onClick={() => navigate(routeConstants.ADMIN_ROOM_ROUTE, {replace: false})}>Xem phòng chiếu</span>
                <span>Thông tin</span>
                <span onClick={() => {
                    setNameBranch(Branch.name)
                    setDeleteBranchVisible(true)
                }}>Xoá</span>
            </Space>
        }
    ]
    const fakeData = [
        {
            key: '1',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },
        {
            key: '2',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },
        {
            key: '3',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },
        {
            key: '4',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },
        {
            key: '5',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },
        {
            key: '6',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },
        {
            key: '7',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },
        {
            key: '8',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },
        {
            key: '9',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },
        {
            key: '10',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },
        {
            key: '11',
            name: 'Chi nhánh 1',
            status: 'Đang hoạt động',
        },

    ]
    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>QUẢN LÝ CHI NHÁNH</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên chi nhánh..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                    />
                    <Button 
                        type="primary"
                        onClick={() => setAddBranchVisible(true)}
                    >Thêm chi nhánh
                    </Button>
                    <AddBranch
                        onClose={handleCloseAddBranch}
                        isModalVisible={addBranchVisible}
                    />
                    
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={fakeData}
                clasName="table"
            />
            <DeleteBranch
                onClose={handleCloseDeleteBranch}
                isModalVisible={deleteBranchVisible}
                nameBranch={nameBranch}
            />


        </div>
    )
}
export default memo(ManageBranchComp);
