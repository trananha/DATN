import React, {memo, useState, useCallback, useEffect} from "react";
import {Table, Button, Space, Input} from "antd";
import AddBranch from "../Modal/AddBranch";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";
import { getAllBranchs } from "../../services/BranchService";

const {Search} = Input


function ManageBranch () {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');
    //const [nameBranch, setNameBranch] = useState('');
    const [branch, setBranch] = useState({})

    const [editBranchVisible, setEditBranchVisible] = useState(false);
    const handleCloseEditBranch = useCallback(() => {
        setEditBranchVisible(false);
    }, [])
    
    const [addBranchVisible, setAddBranchVisible] = useState(false);
    const handleCloseAddBranch = useCallback(() => {
        setAddBranchVisible(false);
    }, [])

    // const [deleteBranchVisible, setDeleteBranchVisible] = useState(false);
    // const handleCloseDeleteBranch = useCallback(() => {
    //     setDeleteBranchVisible(false);
    // }, [])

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
                <Button 
                    type="primary"
                    onClick={() => navigate("/admin/" + routeConstants.ADMIN_ROOM_ROUTE + `?id_branch=${branch.id}`, {replace: false})}
                >Xem phòng chiếu</Button>
                <Button
                    type="secondary"
                    onClick={() => {
                        setEditBranchVisible(true);
                        setBranch(branch)
                    }}
                >Thông tin</Button>
                {/* <span onClick={() => {
                    setNameBranch(branch.name)
                    setDeleteBranchVisible(true)
                }}>Xoá</span> */}
            </Space>
        }
    ]
    const getBranchs = useCallback(() => {
        getAllBranchs()
            .then(result => {
                if (result.isSuccess) setData(result.data)
            })
    }, []) 
    useEffect(() => {
        getBranchs();
    }, [getBranchs])

    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>Quản lý chi nhánh</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên chi nhánh..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                        onSearch={word => setKeyword(word)}
                        onPressEnter={e => setKeyword(e.target.value)}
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
                dataSource={data.filter(item => item.name.includes(keyword))}
                clasName="table"
                rowKey={setKey}
            />
            {
                addBranchVisible && 
                <AddBranch
                    onClose={handleCloseAddBranch}
                    isModalVisible={addBranchVisible}
                    type="add"
                    getBranchs={getBranchs}
                />
            }
            {
                editBranchVisible &&
                <AddBranch
                    onClose={handleCloseEditBranch}
                    isModalVisible={editBranchVisible}
                    type="edit"
                    branch={branch}
                    getBranchs={getBranchs}
                />

            }
            {/* {
                deleteBranchVisible &&
                <DeleteBranch
                    onClose={handleCloseDeleteBranch}
                    isModalVisible={deleteBranchVisible}
                    nameBranch={nameBranch}
                />

            } */}
            


        </div>
    )
}
export default memo(ManageBranch);
