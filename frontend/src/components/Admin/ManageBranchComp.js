import React, {memo, useState, useCallback, useEffect} from "react";
import {Table, Button, Space, Input} from "antd";
import DeleteBranch from "../Modal/DeleteBranch";
import AddBranch from "../Modal/AddBranch";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";
import { getAllBranchs } from "../../services/BranchService";
const {Search} = Input


function ManageBranchComp () {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [nameBranch, setNameBranch] = useState('');
    const [branch, setBranch] = useState({})

    const [editBranchVisible, setEditBranchVisible] = useState(false);
    const handleCloseEditBranch = useCallback(() => {
        setEditBranchVisible(false);
    }, [])
    
    const [addBranchVisible, setAddBranchVisible] = useState(false);
    const handleCloseAddBranch = useCallback(() => {
        setAddBranchVisible(false);
    }, [])

    const [deleteBranchVisible, setDeleteBranchVisible] = useState(false);
    const handleCloseDeleteBranch = useCallback(() => {
        setDeleteBranchVisible(false);
    }, [])

    const setKey = text => {
        return text.id
    }
    const columns = [
        {
            title: 'Tên chi nhánh',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Địa chỉ',
            dataIndex: 'address',
            key: 'address',
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, branch) => <Space size="middle">
                <span onClick={() => navigate(routeConstants.ADMIN_ROOM_ROUTE, {replace: false})}>Xem phòng chiếu</span>
                <span
                    onClick={() => {
                        setEditBranchVisible(true);
                        setBranch(branch)
                    }}
                >Thông tin</span>
                <span onClick={() => {
                    setNameBranch(branch.name)
                    setDeleteBranchVisible(true)
                }}>Xoá</span>
            </Space>
        }
    ]
    useEffect(() => {
        getAllBranchs()
            .then(result => {
                if (result.isSuccess) setData(result.data)
            })
    }, [])
    console.log(data)
   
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
                    
                    
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={data.map((item, index) => ({
                    ...item,
                    id: index
                }))}
                clasName="table"
                rowKey={setKey}
            />
            <AddBranch
                onClose={handleCloseAddBranch}
                isModalVisible={addBranchVisible}
                type="add"
            />
            <AddBranch
                onClose={handleCloseEditBranch}
                isModalVisible={editBranchVisible}
                type="edit"
                branch={branch}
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
